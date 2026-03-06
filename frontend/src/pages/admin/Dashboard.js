import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from '../../components/shared/Layout';
import StatCard from '../../components/shared/StatCard';
import DataTable from '../../components/shared/DataTable';
import toast from 'react-hot-toast';

function Overview() {

  const users = JSON.parse(localStorage.getItem("users") || "[]")
  const classes = JSON.parse(localStorage.getItem("classes") || "[]")
  const departments = JSON.parse(localStorage.getItem("departments") || "[]")

  const stats = {
    students: users.filter(u => u.role === 'student').length,
    faculty: users.filter(u => u.role === 'faculty').length,
    classes: classes.length,
    depts: departments.length
  };

  return (
      <div>

        <h1 style={{fontSize:28,fontWeight:800}}>Admin Dashboard</h1>

        <div style={{
          display:'grid',
          gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))',
          gap:16,
          marginTop:30
        }}>

          <StatCard title="Students" value={stats.students} icon="👨‍🎓" color="#059669"/>
          <StatCard title="Faculty" value={stats.faculty} icon="👩‍🏫" color="#0891b2"/>
          <StatCard title="Classes" value={stats.classes} icon="📚" color="#7c3aed"/>
          <StatCard title="Departments" value={stats.depts} icon="🏛" color="#d97706"/>

        </div>

        <DepartmentsTable/>

      </div>
  )
}

function DepartmentsTable(){

  const [form,setForm] = useState({name:'',code:''})
  const [open,setOpen] = useState(false)

  const [departments,setDepartments] = useState([])

  useEffect(()=>{
    const data = JSON.parse(localStorage.getItem("departments") || "[]")
    setDepartments(data)
  },[])

  const addDepartment = () => {

    const newDept = {
      _id: Date.now(),
      name: form.name,
      code: form.code
    }

    const updated = [...departments,newDept]

    localStorage.setItem("departments",JSON.stringify(updated))

    setDepartments(updated)

    toast.success("Department added")

    setForm({name:'',code:''})
    setOpen(false)
  }

  const deleteDept = (id) => {

    const updated = departments.filter(d=>d._id !== id)

    localStorage.setItem("departments",JSON.stringify(updated))

    setDepartments(updated)

    toast.success("Department deleted")
  }

  const cols = [
    {key:'name',label:'Name'},
    {key:'code',label:'Code'},
    {key:'_id',label:'',render:id=>(
          <button onClick={()=>deleteDept(id)}>Delete</button>
      )}
  ]

  return(

      <div style={{marginTop:40}}>

        <button onClick={()=>setOpen(!open)}>Add Department</button>

        {open && (

            <div style={{marginTop:20}}>

              <input
                  placeholder="Department name"
                  value={form.name}
                  onChange={e=>setForm({...form,name:e.target.value})}
              />

              <input
                  placeholder="Code"
                  value={form.code}
                  onChange={e=>setForm({...form,code:e.target.value})}
              />

              <button onClick={addDepartment}>Save</button>

            </div>

        )}

        <DataTable columns={cols} data={departments}/>

      </div>
  )
}

function ClassesPage(){

  const [classes,setClasses] = useState([])
  const [departments,setDepartments] = useState([])

  const [open,setOpen] = useState(false)

  const [form,setForm] = useState({
    name:'',
    code:'',
    semester:'',
    department:''
  })

  useEffect(()=>{

    setClasses(JSON.parse(localStorage.getItem("classes") || "[]"))

    setDepartments(JSON.parse(localStorage.getItem("departments") || "[]"))

  },[])

  const addClass = () => {

    const newClass = {
      _id: Date.now(),
      ...form
    }

    const updated = [...classes,newClass]

    localStorage.setItem("classes",JSON.stringify(updated))

    setClasses(updated)

    toast.success("Class created")

    setForm({name:'',code:'',semester:'',department:''})
    setOpen(false)
  }

  const deleteClass = (id) => {

    const updated = classes.filter(c=>c._id !== id)

    localStorage.setItem("classes",JSON.stringify(updated))

    setClasses(updated)

    toast.success("Class deleted")
  }

  const cols = [
    {key:'name',label:'Class'},
    {key:'code',label:'Code'},
    {key:'semester',label:'Semester'},
    {key:'_id',label:'',render:id=>(
          <button onClick={()=>deleteClass(id)}>Delete</button>
      )}
  ]

  return(

      <div>

        <h1>Classes</h1>

        <button onClick={()=>setOpen(!open)}>New Class</button>

        {open && (

            <div style={{marginTop:20}}>

              <input
                  placeholder="Class name"
                  value={form.name}
                  onChange={e=>setForm({...form,name:e.target.value})}
              />

              <input
                  placeholder="Code"
                  value={form.code}
                  onChange={e=>setForm({...form,code:e.target.value})}
              />

              <input
                  placeholder="Semester"
                  value={form.semester}
                  onChange={e=>setForm({...form,semester:e.target.value})}
              />

              <select
                  value={form.department}
                  onChange={e=>setForm({...form,department:e.target.value})}
              >

                <option>Select Department</option>

                {departments.map(d=>(
                    <option key={d._id} value={d._id}>{d.name}</option>
                ))}

              </select>

              <button onClick={addClass}>Save</button>

            </div>

        )}

        <DataTable columns={cols} data={classes}/>

      </div>
  )
}

function AttendancePage(){

  const [classes,setClasses] = useState([])
  const [attendance,setAttendance] = useState([])

  const [editing,setEditing] = useState(null)

  const [form,setForm] = useState({
    classId:'',
    student:'',
    status:'present',
    date:''
  })

  useEffect(()=>{

    setClasses(JSON.parse(localStorage.getItem("classes") || "[]"))
    setAttendance(JSON.parse(localStorage.getItem("attendance") || "[]"))

  },[])

  const saveAttendance = () => {

    let updated

    if(editing){

      updated = attendance.map(a =>
          a.id === editing ? {...form,id:editing} : a
      )

      toast.success("Attendance updated")

    }else{

      const newRecord = {
        id:Date.now(),
        ...form
      }

      updated = [...attendance,newRecord]

      toast.success("Attendance marked")

    }

    localStorage.setItem("attendance",JSON.stringify(updated))

    setAttendance(updated)

    setForm({classId:'',student:'',status:'present',date:''})
    setEditing(null)
  }

  const editAttendance = (a) => {

    setForm(a)
    setEditing(a.id)
  }

  return(

      <div>

        <h1>Attendance</h1>

        <select
            value={form.classId}
            onChange={e=>setForm({...form,classId:e.target.value})}
        >

          <option>Select Class</option>

          {classes.map(c=>(
              <option key={c._id} value={c._id}>{c.name}</option>
          ))}

        </select>

        <input
            placeholder="Student name"
            value={form.student}
            onChange={e=>setForm({...form,student:e.target.value})}
        />

        <input
            type="date"
            value={form.date}
            onChange={e=>setForm({...form,date:e.target.value})}
        />

        <select
            value={form.status}
            onChange={e=>setForm({...form,status:e.target.value})}
        >
          <option value="present">Present</option>
          <option value="absent">Absent</option>
        </select>

        <button onClick={saveAttendance}>
          {editing ? "Update Attendance" : "Mark Attendance"}
        </button>


        <h2 style={{marginTop:30}}>Attendance Records</h2>

        {attendance.map(a=>{

          const classObj = classes.find(c=>c._id === a.classId)

          return(

              <div key={a.id} style={{marginBottom:10}}>

                {classObj?.name} — {a.student} — {a.status} — {a.date}

                <button onClick={()=>editAttendance(a)}>Edit</button>

              </div>

          )

        })}

      </div>

  )

}

function SchedulePage(){

  const [classes,setClasses] = useState([])
  const [schedules,setSchedules] = useState([])

  const [editing,setEditing] = useState(null)

  const [form,setForm] = useState({
    classId:'',
    date:'',
    startTime:'',
    endTime:''
  })

  useEffect(()=>{

    setClasses(JSON.parse(localStorage.getItem("classes") || "[]"))
    setSchedules(JSON.parse(localStorage.getItem("schedule") || "[]"))

  },[])

  const saveSchedule = () => {

    let updated

    if(editing){

      updated = schedules.map(s =>
          s.id === editing ? {...form,id:editing} : s
      )

      toast.success("Schedule updated")

    }else{

      const newSchedule = {
        id:Date.now(),
        ...form
      }

      updated = [...schedules,newSchedule]

      toast.success("Schedule created")
    }

    localStorage.setItem("schedule",JSON.stringify(updated))

    setSchedules(updated)

    setForm({classId:'',date:'',startTime:'',endTime:''})
    setEditing(null)
  }

  const editSchedule = (s) => {

    setForm(s)
    setEditing(s.id)
  }

  return(

      <div>

        <h1>Class Schedule</h1>

        <select
            value={form.classId}
            onChange={e=>setForm({...form,classId:e.target.value})}
        >
          <option>Select Class</option>

          {classes.map(c=>(
              <option key={c._id} value={c._id}>{c.name}</option>
          ))}

        </select>

        <input
            type="date"
            value={form.date}
            onChange={e=>setForm({...form,date:e.target.value})}
        />

        <input
            type="time"
            value={form.startTime}
            onChange={e=>setForm({...form,startTime:e.target.value})}
        />

        <input
            type="time"
            value={form.endTime}
            onChange={e=>setForm({...form,endTime:e.target.value})}
        />

        <button onClick={saveSchedule}>
          {editing ? "Update Schedule" : "Create Schedule"}
        </button>


        <h2 style={{marginTop:30}}>Existing Schedule</h2>

        {schedules.map(s=>{

          const classObj = classes.find(c=>c._id === s.classId)

          return(

              <div key={s.id} style={{marginBottom:10}}>

                {classObj?.name} — {s.date} — {s.startTime} to {s.endTime}

                <button onClick={()=>editSchedule(s)}>Edit</button>

              </div>

          )

        })}

      </div>

  )

}

export default function AdminDashboard(){

  return(

      <Layout>

        <Routes>

          <Route index element={<Overview/>}/>
          <Route path="departments" element={<DepartmentsTable/>}/>
          <Route path="classes" element={<ClassesPage/>}/>
          <Route path="attendance" element={<AttendancePage/>}/>
          <Route path="schedule" element={<SchedulePage/>}/>

        </Routes>

      </Layout>

  )
}