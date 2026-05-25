package com.example.alrasheeduniversityapp

import java.io.Serializable

data class Subject(
    val id: String,
    val name: String,
    val teacher: String,
    val time: String,
    val room: String,
    val isApproved: Boolean = false,
    val lectures: MutableList<Lecture> = mutableListOf()
) : Serializable

data class Lecture(
    val id: String,
    val title: String,
    val date: String,
    val content: String
) : Serializable