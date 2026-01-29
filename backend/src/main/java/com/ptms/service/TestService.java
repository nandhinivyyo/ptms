package com.ptms.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;


import com.ptms.dto.TestDTO;
import com.ptms.model.Classroom;
import com.ptms.model.Test;
import com.ptms.repository.ClassroomRepository;
import com.ptms.repository.TestRepository;

@Service
public class TestService {

    @Autowired
    private TestRepository testRepository;

    @Autowired
    private ClassroomRepository classroomRepository;

    public Test createTest(TestDTO dto) {

        Classroom classroom = classroomRepository.findById(dto.getClassroomId())
                .orElseThrow(() -> new RuntimeException("Classroom not found"));

        Test test = new Test();
        test.setTitle(dto.getTitle());
        test.setDuration(dto.getDuration());
        test.setStartTime(dto.getStartTime());
        test.setEndTime(dto.getEndTime());
        test.setClassroom(classroom);

        return testRepository.save(test);
    }

    public List<Test> getTestsByClassroom(Long classroomId) {
        return testRepository.findByClassroomId(classroomId);
    }

}
