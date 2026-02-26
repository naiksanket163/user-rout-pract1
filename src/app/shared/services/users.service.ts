import { Injectable } from '@angular/core';
import { IUser } from '../models/user';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UsersService {
  constructor() {}

  usersArr: Array<IUser> = [
    {
      userName: 'May',
      userId: '125',
      userRole: 1,
      profileDescription: 'Frontend developer with Angular experience.',
      profileImage: 'https://tse3.mm.bing.net/th/id/OIP.mgPRK1sKmDaiuRPf8XU-mQHaHa?pid=Api&P=0&h=180',
      skills: ['Angular', 'TypeScript', 'HTML', 'CSS'],
      experienceYears: 2,
      isActive: true,
      address: {
        current: {
          city: 'Pune',
          state: 'Maharashtra',
          country: 'India',
          zipcode: '411001',
        },
        permanent: {
          city: 'Latur',
          state: 'Maharashtra',
          country: 'India',
          zipcode: '413512',
        },
      },
    },
    {
      userName: 'Rahul',
      userId: '126',
      userRole: 1,
      profileDescription: 'Node.js backend developer working with MongoDB.',
      profileImage: 'https://tse4.mm.bing.net/th/id/OIP.FdYBeA-pveP94ioeZvPAvwHaHa?pid=Api&P=0&h=180',
      skills: ['Node.js', 'Express', 'MongoDB'],
      experienceYears: 3,
      isActive: true,
      address: {
        current: {
          city: 'Mumbai',
          state: 'Maharashtra',
          country: 'India',
          zipcode: '400001',
        },
        permanent: {
          city: 'Nagpur',
          state: 'Maharashtra',
          country: 'India',
          zipcode: '440001',
        },
      },
    },
    {
      userName: 'Sneha',
      userId: '127',
      userRole: 1,
      profileDescription: 'HR executive handling recruitment and onboarding.',
      profileImage: 'https://tse3.mm.bing.net/th/id/OIP.mgPRK1sKmDaiuRPf8XU-mQHaHa?pid=Api&P=0&h=180',
      skills: ['Recruitment', 'Communication', 'MS Excel'],
      experienceYears: 4,
      isActive: true,
      address: {
        current: {
          city: 'Hyderabad',
          state: 'Telangana',
          country: 'India',
          zipcode: '500001',
        },
        permanent: {
          city: 'Nanded',
          state: 'Maharashtra',
          country: 'India',
          zipcode: '431601',
        },
      },
    },
    {
      userName: 'Amit',
      userId: '128',
      userRole: 1,
      profileDescription: 'System administrator managing infrastructure.',
      profileImage: 'https://tse4.mm.bing.net/th/id/OIP.FdYBeA-pveP94ioeZvPAvwHaHa?pid=Api&P=0&h=180',
      skills: ['Linux', 'Networking', 'AWS'],
      experienceYears: 5,
      isActive: false,
      address: {
        current: {
          city: 'Bangalore',
          state: 'Karnataka',
          country: 'India',
          zipcode: '560001',
        },
        permanent: {
          city: 'Solapur',
          state: 'Maharashtra',
          country: 'India',
          zipcode: '413001',
        },
      },
    },
    {
      userName: 'Pooja',
      userId: '129',
      userRole: 2,
      profileDescription: 'UI/UX designer with Figma and Adobe XD experience.',
      profileImage: 'https://tse3.mm.bing.net/th/id/OIP.mgPRK1sKmDaiuRPf8XU-mQHaHa?pid=Api&P=0&h=180',
      skills: ['Figma', 'Adobe XD', 'Wireframing'],
      experienceYears: 3,
      isActive: true,
      address: {
        current: {
          city: 'Pune',
          state: 'Maharashtra',
          country: 'India',
          zipcode: '411002',
        },
        permanent: {
          city: 'Kolhapur',
          state: 'Maharashtra',
          country: 'India',
          zipcode: '416003',
        },
      },
    },
    {
      userName: 'Vikas',
      userId: '130',
      userRole: 2,
      profileDescription: 'Full stack developer working on MEAN stack.',
      profileImage: 'https://tse4.mm.bing.net/th/id/OIP.FdYBeA-pveP94ioeZvPAvwHaHa?pid=Api&P=0&h=180',
      skills: ['Angular', 'Node.js', 'MongoDB', 'Express'],
      experienceYears: 4,
      isActive: true,
      address: {
        current: {
          city: 'Nashik',
          state: 'Maharashtra',
          country: 'India',
          zipcode: '422001',
        },
        permanent: {
          city: 'Aurangabad',
          state: 'Maharashtra',
          country: 'India',
          zipcode: '431001',
        },
      },
    },
    {
      userName: 'Kiran',
      userId: '131',
      userRole: 2,
      profileDescription: 'Project manager handling multiple web projects.',
      profileImage: 'https://tse3.mm.bing.net/th/id/OIP.mgPRK1sKmDaiuRPf8XU-mQHaHa?pid=Api&P=0&h=180',
      skills: ['Project Management', 'Agile', 'Scrum'],
      experienceYears: 7,
      isActive: true,
      address: {
        current: {
          city: 'Delhi',
          state: 'Delhi',
          country: 'India',
          zipcode: '110001',
        },
        permanent: {
          city: 'Jaipur',
          state: 'Rajasthan',
          country: 'India',
          zipcode: '302001',
        },
      },
    },
    {
      userName: 'Neha',
      userId: '132',
      userRole: 1,
      profileDescription:
        'QA engineer experienced in manual and automation testing.',
      profileImage: 'https://tse3.mm.bing.net/th/id/OIP.mgPRK1sKmDaiuRPf8XU-mQHaHa?pid=Api&P=0&h=180',
      skills: ['Selenium', 'Manual Testing', 'API Testing'],
      experienceYears: 3,
      isActive: false,
      address: {
        current: {
          city: 'Chennai',
          state: 'Tamil Nadu',
          country: 'India',
          zipcode: '600001',
        },
        permanent: {
          city: 'Madurai',
          state: 'Tamil Nadu',
          country: 'India',
          zipcode: '625001',
        },
      },
    },
    {
      userName: 'Arjun',
      userId: '133',
      userRole: 1,
      profileDescription: 'Data analyst working with Python and Power BI.',
      profileImage: 'https://tse4.mm.bing.net/th/id/OIP.FdYBeA-pveP94ioeZvPAvwHaHa?pid=Api&P=0&h=180',
      skills: ['Python', 'Power BI', 'SQL'],
      experienceYears: 2,
      isActive: true,
      address: {
        current: {
          city: 'Indore',
          state: 'Madhya Pradesh',
          country: 'India',
          zipcode: '452001',
        },
        permanent: {
          city: 'Bhopal',
          state: 'Madhya Pradesh',
          country: 'India',
          zipcode: '462001',
        },
      },
    },
  ];

  fetchData(): Observable<IUser[]> {
    return of(this.usersArr);
  }

  fetchSingleId(id : string):Observable<IUser>{
    let getIndex = this.usersArr.find(u => u.userId === id)!
    return of(getIndex)
  }

  createUser(user : IUser):Observable<IUser>{
    this.usersArr.unshift(user)
    return of(user)
  }

  removeUser(id: string) : Observable<IUser[]>{
    let getIndex = this.usersArr.findIndex(u => u.userId === id)!
    let arr = this.usersArr.splice(getIndex,1)
    return of(arr)
  }

  updateUser(user : IUser):Observable<IUser>{
    let getIndex = this.usersArr.findIndex(u => u.userId === user.userId)

    this.usersArr[getIndex] = user
    return of(user)
  }
}
