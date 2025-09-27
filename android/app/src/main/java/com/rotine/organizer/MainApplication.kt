package com.rotine.organizer

import android.app.Application
import com.facebook.react.PackageList
import com.facebook.react.ReactApplication
import com.facebook.react.ReactNativeHost
import com.facebook.react.ReactPackage
import com.facebook.soloader.SoLoader
import com.rotine.organizer.tasks.TaskManagerPackage

class MainApplication : Application(), ReactApplication {
    private val mReactNativeHost: ReactNativeHost = object : ReactNativeHost(this) {
        override fun getUseDeveloperSupport(): Boolean = true
        override fun getPackages(): List<ReactPackage> = PackageList(this).packages.apply {
            add(TaskManagerPackage())
        }
        override fun getJSMainModuleName(): String = "index"
    }
    override fun getReactNativeHost(): ReactNativeHost = mReactNativeHost
    override fun onCreate() {
        super.onCreate()
        SoLoader.init(this, false)
    }
}
