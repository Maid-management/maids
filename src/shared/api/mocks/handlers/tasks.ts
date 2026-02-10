import { http } from "../http";
import type { ApiSchemas } from "../../schema";
import { HttpResponse } from "msw";

const tasks: ApiSchemas["Task"][] = [
  {
    id: 1,
    work: {
      id: 1,
      name: "Текущая",
    },
    room: {
      id: 1,
      name: "401",
    },
    status: "new",
    comments: [
      {
        id: 1,
        user_id: 5,
        text: "Моющее у админа",
      },
      {
        id: 2,
        user_id: 5,
        text: "Взьми перед уборкой!",
      },
    ],
  },
  {
    id: 2,
    work: {
      id: 1,
      name: "Текущая",
    },
    room: {
      id: 3,
      name: "402",
    },
    status: "new",
    comments: [],
  },
  {
    id: 3,
    work: {
      id: 1,
      name: "Текущая",
    },
    room: {
      id: 3,
      name: "405",
    },
    status: "new",
    comments: [],
  },
];

export const taskHandlers = [
  http.get("/tasks", async () => {
    //await delay(1000);
    return HttpResponse.json(tasks);
  }),

  http.patch("/tasks/{taskId}", async ({ params }) => {
    const { taskId } = params;
    const index = tasks.findIndex((task) => task.id === Number(taskId));
    if (index === -1) {
      return HttpResponse.json({ message: "Board not found" }, { status: 404 });
    }

    tasks[index].status = "new";

    return new HttpResponse(null, { status: 204 });
  }),

  http.get("/tasks/{taskId}", async ({ params }) => {
    const { taskId } = params;
    const index = tasks.findIndex((task) => task.id === Number(taskId));
    //await delay(1000);

    if (index === -1) {
      return HttpResponse.json({ message: "Board not found" }, { status: 404 });
    }

    tasks[index].checklists = [
      { id: 1, name: "Чистота душевой", category: "clan" },
      { id: 2, name: "Чистота раковины", category: "clan" },
      { id: 3, name: "заправка постельного белья", category: "clan" },
    ];

    return HttpResponse.json(tasks[index]);
  }),

  http.post("/tasks/{taskId}/comment", async ({ params, request }) => {
    const { taskId } = params;
    const task = tasks.find((task) => task.id === Number(taskId));

    if (!task) {
      return HttpResponse.json({ message: "Board not found" }, { status: 404 });
    }

    const data = (await request.json()) as ApiSchemas["CommentRequest"];
    //await delay(1000);

    task.comments = [
      ...task.comments,
      {
        id: 5,
        user_id: 1,
        text: data.text,
      } as ApiSchemas["CommentItem"],
    ];

    return new HttpResponse(null, { status: 200 });
  }),

  // http.post("/tasks/{taskId}", async ({ params }) => {
  //   const { taskId } = params;
  //   const index = tasks.findIndex((task) => task.id === Number(taskId));
  //
  //   if (index === -1) {
  //     return HttpResponse.json({ message: "Board not found" }, { status: 404 });
  //   }
  //
  //   tasks.splice(index, 1);
  //   //await delay(5000);
  //
  //   return HttpResponse.json(tasks);
  // }),
];
