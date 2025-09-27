// Atenção: Gradle 9.1.0 pode exigir versões recentes do Android Gradle Plugin.
// Ajustar se ocorrer incompatibilidade.
plugins {
    id("com.android.application") version "8.5.0" apply false
    id("org.jetbrains.kotlin.android") version "2.0.0" apply false
    id("com.google.devtools.ksp") version "2.0.0-1.0.21" apply false
}

task<Delete>("clean") {
    delete(rootProject.buildDir)
}
