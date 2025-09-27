package com.rotine.organizer.tasks

import androidx.room.Entity
import androidx.room.PrimaryKey

@Entity(tableName = "tasks")
data class TaskEntity(
    @PrimaryKey(autoGenerate = true) val id: Long = 0,
    val title: String,
    val description: String?,
    val dayOfWeek: Int,
    val category: String?,
    val priority: Int,
    val dueTime: Long?,
    val completed: Boolean,
    val createdAt: Long,
    val updatedAt: Long
)
