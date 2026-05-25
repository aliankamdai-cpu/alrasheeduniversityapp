package com.example.alrasheeduniversityapp

import android.os.Bundle
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.EditText
import androidx.appcompat.app.AlertDialog
import androidx.fragment.app.Fragment
import androidx.fragment.app.activityViewModels
import androidx.navigation.fragment.findNavController
import androidx.recyclerview.widget.LinearLayoutManager
import com.example.alrasheeduniversityapp.databinding.FragmentScheduleBinding

class ScheduleFragment : Fragment() {
    
    private var _binding: FragmentScheduleBinding? = null
    private val binding get() = _binding!!
    
    private val viewModel: UniversityViewModel by activityViewModels()
    private lateinit var adapter: SubjectAdapter

    override fun onCreateView(
        inflater: LayoutInflater, container: ViewGroup?,
        savedInstanceState: Bundle?
    ): View {
        _binding = FragmentScheduleBinding.inflate(inflater, container, false)
        return binding.root
    }

    override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
        super.onViewCreated(view, savedInstanceState)
        
        setupRecyclerView()
        
        binding.fabAddSubject.setOnClickListener {
            showAddSubjectDialog()
        }
        
        viewModel.subjects.observe(viewLifecycleOwner) { subjects ->
            adapter.updateSubjects(subjects, viewModel.isAdmin.value ?: false)
        }

        viewModel.isAdmin.observe(viewLifecycleOwner) { isAdmin ->
            adapter.updateSubjects(viewModel.subjects.value ?: emptyList(), isAdmin)
        }
    }

    private fun setupRecyclerView() {
        adapter = SubjectAdapter(
            subjects = emptyList(),
            isAdmin = viewModel.isAdmin.value ?: false,
            onItemClick = { subject ->
                val bundle = Bundle().apply {
                    putString("subjectId", subject.id)
                }
                findNavController().navigate(R.id.action_navigation_schedule_to_lecturesFragment, bundle)
            },
            onApproveClick = { subject ->
                viewModel.approveSubject(subject.id)
            }
        )
        binding.recyclerSubjects.layoutManager = LinearLayoutManager(requireContext())
        binding.recyclerSubjects.adapter = adapter
    }

    private fun showAddSubjectDialog() {
        val dialogView = LayoutInflater.from(requireContext()).inflate(R.layout.dialog_add_subject, null)
        val nameInput = dialogView.findViewById<EditText>(R.id.edit_subject_name)
        val teacherInput = dialogView.findViewById<EditText>(R.id.edit_teacher)
        val timeInput = dialogView.findViewById<EditText>(R.id.edit_time)
        val roomInput = dialogView.findViewById<EditText>(R.id.edit_room)

        AlertDialog.Builder(requireContext())
            .setTitle("Add New Subject")
            .setView(dialogView)
            .setPositiveButton("Add") { _, _ ->
                val name = nameInput.text.toString()
                val teacher = teacherInput.text.toString()
                val time = timeInput.text.toString()
                val room = roomInput.text.toString()
                
                if (name.isNotEmpty()) {
                    viewModel.addSubject(name, teacher, time, room)
                }
            }
            .setNegativeButton("Cancel", null)
            .show()
    }

    override fun onDestroyView() {
        super.onDestroyView()
        _binding = null
    }
}