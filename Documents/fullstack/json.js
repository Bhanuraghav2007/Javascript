const course={
    courseName:"JavaScript",
    duration:"3 months",
    level:"Beginner",
   instructor:"bhanu",
}
//course.instructor iski jagha 
const {instructor:inst}=course;//kha se value extract krni hai
console.log(inst);//destructuring object

//method
const navbar=()=>{
    console.log("Welcome to "+inst+"'s course on "+course.courseName);
}
navbar();//calling method
//api data simulation -jb bhi apna kaam kisi aur pr daalna hota hai
{
   "name":"John Doe",
   "course" : "JavaScript",
   "duration":"3 months",
   "instructor":"bhanu"
}//json format
