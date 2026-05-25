package com.example.alrasheeduniversityapp

import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.TextView
import androidx.recyclerview.widget.RecyclerView

class SubjectAdapter(
    private var subjects: List<Subject>,
    private var isAdmin: Boolean = false,
    private val onItemClick: (Subject) -> Unit,
    private val onApproveClick: (Subject) -> Unit = {}
) : RecyclerView.Adapter<SubjectAdapter.SubjectViewHolder>() {

    class SubjectViewHolder(view: View) : RecyclerView.ViewHolder(view) {
        val nameText: TextView = view.findViewById(R.id.subject_name)
        val detailsText: TextView = view.findViewById(R.id.subject_details)
        val timeText: TextView = view.findViewById(R.id.subject_time)
        val lectureCountText: TextView = view.findViewById(R.id.lecture_count)
        val statusText: TextView = view.findViewById(R.id.subject_status)
        val approveButton: View = view.findViewById(R.id.btn_approve)
    }

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): SubjectViewHolder {
        val view = LayoutInflater.from(parent.context)
            .inflate(R.layout.item_subject, parent, false)
        return SubjectViewHolder(view)
    }

    override fun onBindViewHolder(holder: SubjectViewHolder, position: Int) {
        val subject = subjects[position]
        holder.nameText.text = subject.name
        holder.detailsText.text = "${subject.teacher} - ${subject.room}"
        holder.timeText.text = subject.time
        holder.lectureCountText.text = "${subject.lectures.size} Lectures"

        if (subject.isApproved) {
            holder.statusText.text = "Approved"
            holder.statusText.setTextColor(holder.itemView.context.getColor(R.color.status_success))
            holder.statusText.setTypeface(null, android.graphics.Typeface.BOLD)
            holder.approveButton.visibility = View.GONE
            holder.itemView.isEnabled = true
            holder.itemView.alpha = 1.0f
        } else {
            holder.statusText.text = "Pending Approval"
            holder.statusText.setTextColor(holder.itemView.context.getColor(R.color.status_warning))
            holder.statusText.setTypeface(null, android.graphics.Typeface.ITALIC)
            holder.approveButton.visibility = if (isAdmin) View.VISIBLE else View.GONE
            holder.itemView.isEnabled = isAdmin
            holder.itemView.alpha = if (isAdmin) 1.0f else 0.7f
        }
        
        holder.approveButton.setOnClickListener { onApproveClick(subject) }
        holder.itemView.setOnClickListener { if (subject.isApproved || isAdmin) onItemClick(subject) }
    }

    override fun getItemCount() = subjects.size

    fun updateSubjects(newSubjects: List<Subject>, adminMode: Boolean = isAdmin) {
        subjects = newSubjects
        isAdmin = adminMode
        notifyDataSetChanged()
    }
}