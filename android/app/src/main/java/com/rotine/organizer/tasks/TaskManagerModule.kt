package com.rotine.organizer.tasks

import com.facebook.react.bridge.*
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext
import org.json.JSONArray
import org.json.JSONObject

class TaskManagerModule(private val ctx: ReactApplicationContext) : ReactContextBaseJavaModule(ctx) {
    override fun getName(): String = "TaskManager"
    private val scope = CoroutineScope(Dispatchers.IO)

    @ReactMethod
    fun getTasks(promise: Promise) {
        scope.launch {
            try {
                val dao = AppDatabase.get(ctx).taskDao()
                val list = dao.getAll()
                val arr = JSONArray()
                list.forEach { t ->
                    arr.put(JSONObject().apply {
                        put("id", t.id)
                        put("title", t.title)
                        put("description", t.description)
                        put("dayOfWeek", t.dayOfWeek)
                        put("category", t.category)
                        put("priority", t.priority)
                        put("dueTime", t.dueTime)
                        put("completed", t.completed)
                        put("createdAt", t.createdAt)
                        put("updatedAt", t.updatedAt)
                    })
                }
                withContext(Dispatchers.Main) { promise.resolve(arr.toString()) }
            } catch (e: Exception) {
                withContext(Dispatchers.Main) { promise.reject("ERR", e) }
            }
        }
    }

    @ReactMethod
    fun addTask(json: String, promise: Promise) {
        scope.launch {
            try {
                val obj = JSONObject(json)
                val dao = AppDatabase.get(ctx).taskDao()
                val entity = TaskEntity(
                    title = obj.getString("title"),
                    description = obj.optString("description", null),
                    dayOfWeek = obj.getInt("dayOfWeek"),
                    category = obj.optString("category", null),
                    priority = obj.getInt("priority"),
                    dueTime = if (obj.has("dueTime") && !obj.isNull("dueTime")) obj.getLong("dueTime") else null,
                    completed = obj.getBoolean("completed"),
                    createdAt = obj.getLong("createdAt"),
                    updatedAt = obj.getLong("updatedAt")
                )
                val id = dao.insert(entity)
                withContext(Dispatchers.Main) { promise.resolve(id) }
            } catch (e: Exception) {
                withContext(Dispatchers.Main) { promise.reject("ERR", e) }
            }
        }
    }

    @ReactMethod
    fun updateTaskStatus(id: Int, completed: Boolean, promise: Promise) {
        scope.launch {
            try {
                val dao = AppDatabase.get(ctx).taskDao()
                dao.updateStatus(id.toLong(), completed, System.currentTimeMillis())
                withContext(Dispatchers.Main) { promise.resolve(true) }
            } catch (e: Exception) {
                withContext(Dispatchers.Main) { promise.reject("ERR", e) }
            }
        }
    }

    @ReactMethod
    fun getStats(promise: Promise) {
        scope.launch {
            try {
                val dao = AppDatabase.get(ctx).taskDao()
                val list = dao.getAll()
                val total = list.size
                val completed = list.count { it.completed }
                val perDay = (0..6).map { d ->
                    val dayList = list.filter { it.dayOfWeek == d }
                    JSONObject().apply {
                        put("day", d)
                        put("completed", dayList.count { it.completed })
                        put("total", dayList.size)
                    }
                }
                val perCatMap = mutableMapOf<String, MutableList<TaskEntity>>()
                list.forEach { t -> perCatMap.getOrPut(t.category ?: "Outros") { mutableListOf() }.add(t) }
                val perCategory = perCatMap.map { (k, v) ->
                    JSONObject().apply {
                        put("category", k)
                        put("completed", v.count { it.completed })
                        put("total", v.size)
                    }
                }
                val obj = JSONObject().apply {
                    put("total", total)
                    put("completed", completed)
                    put("pending", total - completed)
                    put("completionRate", if (total == 0) 0 else completed.toDouble() / total)
                    put("perDay", JSONArray().apply { perDay.forEach { put(it) } })
                    put("perCategory", JSONArray().apply { perCategory.forEach { put(it) } })
                }
                withContext(Dispatchers.Main) { promise.resolve(obj.toString()) }
            } catch (e: Exception) {
                withContext(Dispatchers.Main) { promise.reject("ERR", e) }
            }
        }
    }

    @ReactMethod
    fun scheduleReminder(taskId: Int, timestamp: Double, promise: Promise) {
        // TODO: Implementar WorkManager / AlarmManager integração com NotificationChannel
        promise.resolve(true)
    }
}
