import { http } from "../http";
import type { ApiSchemas } from "../../schema";

const tasks: ApiSchemas["Task"][] = [
  {
    id: 1,
    type: "Текущая",
    number: 401,
    status: "Новая",
    comments: [
      {
        id: 1,
        user_id: 5,
        message: "Моющее у админа",
      },
      {
        id: 2,
        user_id: 5,
        message: "Взьми перед уборкой!",
      },
    ],
  },
  {
    id: 2,
    type: "Текущая",
    number: 402,
    status: "Новая",
    comments: [],
  },
  {
    id: 3,
    type: "генеральная",
    number: 403,
    status: "Новая",
    comments: [],
  },
  {
    id: 4,
    type: "текущая",
    number: 503,
    status: "Новая",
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

    tasks[index].status = "В работе";

    return new HttpResponse(null, { status: 204 });
  }),

  http.get("/tasks/{taskId}", async ({ params }) => {
    const { taskId } = params;
    const index = tasks.findIndex((task) => task.id === Number(taskId));
    //await delay(1000);

    if (index === -1) {
      return HttpResponse.json({ message: "Board not found" }, { status: 404 });
    }

    tasks[index].checklist = [
      { id: 1, text: "Чистота душевой" },
      { id: 2, text: "Чистота раковины" },
      { id: 3, text: "заправка постельного белья" },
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
        message: data.text,
      } as ApiSchemas["CommentItem"],
    ];

    return new HttpResponse(null, { status: 200 });
  }),

  http.post("/tasks/{taskId}", async ({ params }) => {
    const { taskId } = params;
    const index = tasks.findIndex((task) => task.id === Number(taskId));

    if (index === -1) {
      return HttpResponse.json({ message: "Board not found" }, { status: 404 });
    }

    tasks.splice(index, 1);
    //await delay(5000);

    return HttpResponse.json(tasks);
  }),
];
