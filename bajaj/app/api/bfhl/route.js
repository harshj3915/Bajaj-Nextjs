export async function POST(request) {
  try {
    const body = await request.json();
    const { data } = body;

    if (!data || !Array.isArray(data)) {
      return Response.json({
        is_success: false,
        error: "Invalid input data"
      }, { status: 400 });
    }

    const user_id = "harsh_kothari_003112004";
    const email = "harsh.2022@vitstudent.ac.in";
    const roll_number = "22BCE3655";

    const odd_numbers = [];
    const even_numbers = [];
    const alphabets = [];
    const special_characters = [];
    let sum = 0;
    const alphabet_chars = [];

    for (const item of data) {
      const str = String(item);
      
      if (!isNaN(str) && str.trim() !== '') {
        const num = parseInt(str);
        sum += num;
        
        if (num % 2 === 0) {
          even_numbers.push(str);
        } else {
          odd_numbers.push(str);
        }
      } else if (/^[a-zA-Z]+$/.test(str)) {
        alphabets.push(str.toUpperCase());
        alphabet_chars.push(...str.split(''));
      } else {
        special_characters.push(str);
      }
    }

    let concat_string = "";
    if (alphabet_chars.length > 0) {
      const reversed = alphabet_chars.reverse();
      for (let i = 0; i < reversed.length; i++) {
        if (i % 2 === 0) {
          concat_string += reversed[i].toUpperCase();
        } else {
          concat_string += reversed[i].toLowerCase();
        }
      }
    }

    const response = {
      is_success: true,
      user_id,
      email,
      roll_number,
      odd_numbers,
      even_numbers,
      alphabets,
      special_characters,
      sum: String(sum),
      concat_string
    };

    return Response.json(response, { status: 200 });

  } catch (error) {
    return Response.json({
      is_success: false,
      error: "Internal server error"
    }, { status: 500 });
  }
}

export async function GET() {
  return Response.json({
    operation_code: 1
  }, { status: 200 });
}
