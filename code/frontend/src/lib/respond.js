export function success(message, data = {}) {
  return Response.json(
    {
      success: true,
      message,
      data
    },
    { status: 200 }
  );
}

export function fail(message, code = "BAD_REQUEST", status = 400) {
  return Response.json(
    {
      success: false,
      message,
      code
    },
    { status }
  );
}
