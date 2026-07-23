from sqlalchemy.orm import Session

from models.quiz_result import QuizResult


def save_quiz_result(
    db: Session,
    student_id: int,
    course_id: int,
    chapter_id: int,
    score: int,
    total_questions: int,
    percentage: int,
):

    result = QuizResult(
        student_id=student_id,
        course_id=course_id,
        chapter_id=chapter_id,
        score=score,
        total_questions=total_questions,
        percentage=percentage,
    )

    db.add(result)
    db.commit()
    db.refresh(result)

    return result


def get_student_quiz_results(
    db: Session,
    student_id: int,
):
    return (
        db.query(QuizResult)
        .filter(
            QuizResult.student_id == student_id
        )
        .all()
    )