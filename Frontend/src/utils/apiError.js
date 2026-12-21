// Turns an Axios error into something the screen can show.
//
// Returns { message, fieldErrors, status }
//  - message:     one sentence for the user
//  - fieldErrors: { email: '...' } when the backend validation failed
//  - status:      the HTTP status code, or 0 when there was no response

export const parseApiError = (error) => {
  // The server answered with an error status (400, 404, 409, 500...)
  if (error.response) {
    const data = error.response.data;
    return {
      message: data?.message || 'Something went wrong on the server. Try again.',
      fieldErrors: data?.errors || {},
      status: error.response.status,
    };
  }

  // The request was sent but nothing came back: the backend is not running.
  if (error.request) {
    return {
      message: 'Can’t reach the server. Check that the backend is running, then try again.',
      fieldErrors: {},
      status: 0,
    };
  }

  return {
    message: 'Something went wrong. Try again.',
    fieldErrors: {},
    status: 0,
  };
};
