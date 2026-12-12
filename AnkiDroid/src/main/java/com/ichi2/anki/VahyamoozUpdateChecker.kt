package com.ichi2.anki

import android.app.Activity
import android.app.DownloadManager
import android.content.Context
import android.content.Intent
import android.os.Environment
import androidx.core.net.toUri
import com.google.android.material.dialog.MaterialAlertDialogBuilder
import org.json.JSONObject
import java.net.HttpURLConnection
import java.net.URL

object VahyamoozUpdateChecker {

    private const val VERSION_URL = "https://vahyamooz.ayehavadadeha.ir/version.json"

    fun check(activity: Activity, showNoUpdateMessage: Boolean = false) {
        Thread {
            try {
                val url = URL(VERSION_URL)
                val conn = url.openConnection() as HttpURLConnection
                conn.connectTimeout = 8000
                conn.readTimeout = 8000
                conn.connect()
                val text = conn.inputStream.bufferedReader().readText()
                conn.disconnect()

                val json = JSONObject(text)
                val serverCode = json.getInt("versionCode")
                val serverName = json.getString("versionName")
                val apkUrl = json.getString("apkUrl")
                val changeLog = json.optString("changeLog", "")

                val currentCode = BuildConfig.VERSION_CODE

                activity.runOnUiThread {
                    if (serverCode > currentCode) {
                        showUpdateDialog(activity, serverName, changeLog, apkUrl)
                    } else if (showNoUpdateMessage) {
                        MaterialAlertDialogBuilder(activity)
                            .setTitle("وحی‌آموز")
                            .setMessage("نسخه شما به‌روز است.")
                            .setPositiveButton("باشه", null)
                            .show()
                    }
                }
            } catch (e: Exception) {
                e.printStackTrace()
            }
        }.start()
    }

    private fun showUpdateDialog(activity: Activity, versionName: String, changeLog: String, apkUrl: String) {
        MaterialAlertDialogBuilder(activity)
            .setTitle("نسخه جدید وحی‌آموز $versionName")
            .setMessage(changeLog.ifEmpty { "نسخه جدید آماده دانلود است. دانلود کنم؟" })
            .setPositiveButton("دانلود و نصب") { _, _ ->
                downloadApk(activity, apkUrl)
            }
            .setNegativeButton("بعداً", null)
            .show()
    }

    private fun downloadApk(activity: Activity, apkUrl: String) {
        try {
            val request = DownloadManager.Request(apkUrl.toUri())
            request.setTitle("دانلود وحی‌آموز")
            request.setDescription("در حال دانلود نسخه جدید...")
            request.setNotificationVisibility(DownloadManager.Request.VISIBILITY_VISIBLE_NOTIFY_COMPLETED)
            request.setDestinationInExternalPublicDir(Environment.DIRECTORY_DOWNLOADS, "vahyamooz.apk")
            request.setMimeType("application/vnd.android.package-archive")
            val dm = activity.getSystemService(Context.DOWNLOAD_SERVICE) as DownloadManager
            dm.enqueue(request)
        } catch (e: Exception) {
            e.printStackTrace()
            val intent = Intent(Intent.ACTION_VIEW, apkUrl.toUri())
            activity.startActivity(intent)
        }
    }
}