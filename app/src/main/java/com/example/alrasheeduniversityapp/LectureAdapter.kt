package com.example.alrasheeduniversityapp

import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.TextView
import androidx.recyclerview.widget.RecyclerView

class LectureAdapter(
    private var lectures: List<Lecture>
) : RecyclerView.Adapter<LectureAdapter.LectureViewHolder>() {

    class LectureViewHolder(view: View) : RecyclerView.ViewHolder(view) {
        val titleText: TextView = view.findViewById(R.id.lecture_title)
        val dateText: TextView = view.findViewById(R.id.lecture_date)
        val contentText: TextView = view.findViewById(R.id.lecture_content)
    }

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): LectureViewHolder {
        val view = LayoutInflater.from(parent.context)
            .inflate(R.layout.item_lecture, parent, false)
        return LectureViewHolder(view)
    }

    override fun onBindViewHolder(holder: LectureViewHolder, position: Int) {
        val lecture = lectures[position]
        holder.titleText.text = lecture.title
        holder.dateText.text = lecture.date
        holder.contentText.text = lecture.content
    }

    override fun getItemCount() = lectures.size

    fun updateLectures(newLectures: List<Lecture>) {
        lectures = newLectures
        notifyDataSetChanged()
    }
}