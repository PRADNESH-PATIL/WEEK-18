import { PrismaClient } from "../generated/prisma";
const prisma = new PrismaClient();


//  INSERT USER

async function insertUser(username: string, password: string, firstName: string, lastName: string) {
  const res = await prisma.user.create({
    data: {
        username,
        password,
        firstName,
        lastName
    }
  })
  console.log(res);
}

insertUser("HOST", "6969", "Pradnesh", "Patil")


// UPDATE USER
/*
interface UpdateParams {
    firstName: string;
    lastName: string;
}

async function updateUser(username: string, {
    firstName,
    lastName
}: UpdateParams) {
  const res = await prisma.user.update({
    where: { username },
    data: {
      firstName,
      lastName
    }
  });
  console.log(res);
}

updateUser("admin1", {
    firstName: "Amit",
    lastName: "Shah"
})*/





// GET USER INFORMATION
/*
async function getUser(username: string) {
    const user = await prisma.user.findFirst({
      where: {
          username: username
      }
    })
    console.log(user);
  }
  
  getUser("admin1");*/




// TODO FUNCTION
//CREATE TODO
/*
  async function createTodo(userId: number, title: string, description: string) {
    const todo = await prisma.todo.create({
      data: {
        title,
        description,
        userId
      },
    });
    console.log(todo);
  
  }
  
  createTodo(1, "go to gym", "go to gym and do 10 pushups");
  */



// GET TODOS
/*
async function getTodos(userId: number,) {
    const todos = await prisma.todo.findMany({
        where: {
            userId: userId,
        },
    });
    console.log(todos);
}

getTodos(1);
*/




// GET TODOS AND USER DETAILS 
/*
async function getTodosAndUserDetails(userId: number, ) {
    const todos = await prisma.todo.findMany({
        where: {
            userId: userId,
        },
        select: {
            user: true,
            title: true,
            description: true
        }
    });
    console.log(todos);
}

getTodosAndUserDetails(1);
*/