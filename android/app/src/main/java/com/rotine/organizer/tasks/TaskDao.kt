package com.rotine.organizer.tasks

import androidx.room.*

@Dao
interface TaskDao {
    @Query("SELECT * FROM tasks")
    suspend fun getAll(): List<TaskEntity>

    @Insert
    suspend fun insert(task: TaskEntity): Long

    @Update
    suspend fun update(task: TaskEntity)

    @Query("UPDATE tasks SET completed = :completed, updatedAt = :updated WHERE id = :id")
    suspend fun updateStatus(id: Long, completed: Boolean, updated: Long)
}
