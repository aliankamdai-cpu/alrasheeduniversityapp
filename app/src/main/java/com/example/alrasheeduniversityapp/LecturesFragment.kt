package com.example.alrasheeduniversityapp

import android.os.Bundle
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import androidx.fragment.app.Fragment
import androidx.fragment.app.activityViewModels
import androidx.recyclerview.widget.LinearLayoutManager
import com.example.alrasheeduniversityapp.databinding.FragmentLecturesBinding

class LecturesFragment : Fragment() {

    private var _binding: FragmentLecturesBinding? = null
    private val binding get() = _binding!!

    private val viewModel: UniversityViewModel by activityViewModels()
    private lateinit var adapter: LectureAdapter

    override fun onCreateView(
        inflater: LayoutInflater, container: ViewGroup?,
        savedInstanceState: Bundle?
    ): View {
        _binding = FragmentLecturesBinding.inflate(inflater, container, false)
        return binding.root
    }

    override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
        super.onViewCreated(view, savedInstanceState)

        val subjectId = arguments?.getString("subjectId") ?: return

        setupRecyclerView()

        viewModel.subjects.observe(viewLifecycleOwner) { subjects ->
            val subject = subjects.find { it.id == subjectId }
            subject?.let {
                binding.lectureSubjectName.text = it.name
                adapter.updateLectures(it.lectures)
            }
        }
    }

    private fun setupRecyclerView() {
        adapter = LectureAdapter(emptyList())
        binding.recyclerLectures.layoutManager = LinearLayoutManager(requireContext())
        binding.recyclerLectures.adapter = adapter
    }

    override fun onDestroyView() {
        super.onDestroyView()
        _binding = null
    }
}