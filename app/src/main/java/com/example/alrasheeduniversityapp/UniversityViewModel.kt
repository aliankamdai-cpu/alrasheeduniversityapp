package com.example.alrasheeduniversityapp

import androidx.lifecycle.LiveData
import androidx.lifecycle.MutableLiveData
import androidx.lifecycle.ViewModel
import java.util.UUID

class UniversityViewModel : ViewModel() {

    private val _subjects = MutableLiveData<List<Subject>>(mutableListOf())
    val subjects: LiveData<List<Subject>> = _subjects

    private val _isAdmin = MutableLiveData<Boolean>(false)
    val isAdmin: LiveData<Boolean> = _isAdmin

    init {
        // Add some mock data
        addSubject("Mobile App Development", "Dr. Ahmad", "08:00 AM", "Room 302", true)
        addSubject("Data Structures", "Prof. Sara", "10:30 AM", "Room 105", false)
    }

    fun setAdminMode(admin: Boolean) {
        _isAdmin.value = admin
    }

    fun addSubject(name: String, teacher: String, time: String, room: String, approved: Boolean = false) {
        val currentList = _subjects.value?.toMutableList() ?: mutableListOf()
        val newSubject = Subject(UUID.randomUUID().toString(), name, teacher, time, room, approved)
        
        // Add a sample lecture to new subjects to simulate teacher activity
        newSubject.lectures.add(Lecture(UUID.randomUUID().toString(), "Introduction to $name", "Today", "Welcome to the course!"))
        
        currentList.add(newSubject)
        _subjects.value = currentList
    }

    fun approveSubject(subjectId: String) {
        val currentList = _subjects.value?.toMutableList() ?: mutableListOf()
        val subjectIndex = currentList.indexOfFirst { it.id == subjectId }
        if (subjectIndex != -1) {
            val subject = currentList[subjectIndex]
            val updatedSubject = subject.copy(isApproved = true)
            currentList[subjectIndex] = updatedSubject
            _subjects.value = currentList
        }
    }

    fun addLectureToSubject(subjectId: String, title: String, date: String, content: String) {
        val currentList = _subjects.value?.toMutableList() ?: mutableListOf()
        val subjectIndex = currentList.indexOfFirst { it.id == subjectId }
        if (subjectIndex != -1) {
            val subject = currentList[subjectIndex]
            subject.lectures.add(Lecture(UUID.randomUUID().toString(), title, date, content))
            _subjects.value = currentList
        }
    }
}