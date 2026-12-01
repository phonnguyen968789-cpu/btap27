window.JAVA_DATA = {
    chapters: [
        {
            id: "chuong-1",
            file: "chuong-1.html",
            title: "Chương 1: Tổng Quan Java, Biến, Kiểu Dữ Liệu & Điều Khiển",
            summary: "Làm quen với JVM/JDK, kiểu dữ liệu nguyên thủy, nhập xuất Scanner, cấu trúc rẽ nhánh và vòng lặp trong Java.",
            topics: [
                {
                    heading: "1.1. Kiến trúc Java (JDK, JRE, JVM) & Cấu trúc chương trình",
                    content: "Mã nguồn Java (.java) được biên dịch thành bytecode (.class) chạy trên máy ảo JVM, giúp thực thi đa nền tảng ('Write Once, Run Anywhere'). Hàm main là điểm bắt đầu của ứng dụng chuẩn.",
                    code: `public class HelloJava {
    public static void main(String[] args) {
        String ngonNgu = "Java";
        int nam = 2026;
        System.out.println("Chào mừng đến với " + ngonNgu + " - " + nam);
    }
}`
                },
                {
                    heading: "1.2. Kiểu dữ liệu nguyên thủy, Toán tử & Cấu trúc điều khiển",
                    content: "Java có 8 kiểu nguyên thủy (byte, short, int, long, float, double, boolean, char) và kiểu tham chiếu như String. Sử dụng if/else, switch và vòng lặp for/while để xử lý logic.",
                    code: `int n = 10;
int tongChan = 0;
for (int i = 1; i <= n; i++) {
    if (i % 2 == 0) {
        tongChan += i;
    }
}
System.out.println("Tổng chẵn: " + tongChan);`
                }
            ],
            exercises: [
                {
                    id: "C1-E1",
                    level: "Dễ",
                    title: "Kiểm tra số chẵn hay lẻ",
                    prompt: "Nhập số nguyên n, in ra \"Chan\" nếu n chẵn, ngược lại in \"Le\".",
                    solution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        System.out.println(n % 2 == 0 ? "Chan" : "Le");
    }
}`
                },
                {
                    id: "C1-E2",
                    level: "Trung bình",
                    title: "Tìm số lớn nhất trong 3 số nguyên",
                    prompt: "Nhập 3 số nguyên a, b, c cách nhau bởi khoảng trắng, in ra giá trị lớn nhất.",
                    solution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int a = sc.nextInt();
        int b = sc.nextInt();
        int c = sc.nextInt();
        System.out.println(Math.max(a, Math.max(b, c)));
    }
}`
                },
                {
                    id: "C1-E3",
                    level: "Khá",
                    title: "Tính tổng các chữ số của số nguyên dương",
                    prompt: "Nhập số nguyên dương n, tính và in ra tổng các chữ số của n.",
                    solution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long n = Math.abs(sc.nextLong());
        long sum = 0;
        while (n > 0) {
            sum += n % 10;
            n /= 10;
        }
        System.out.println(sum);
    }
}`
                },
                {
                    id: "C1-E4",
                    level: "Khó",
                    title: "Kiểm tra số nguyên tố",
                    prompt: "Nhập số nguyên n, in ra \"YES\" nếu n là số nguyên tố, ngược lại in \"NO\".",
                    solution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        if (n < 2) {
            System.out.println("NO");
            return;
        }
        boolean isPrime = true;
        for (int i = 2; i * i <= n; i++) {
            if (n % i == 0) {
                isPrime = false;
                break;
            }
        }
        System.out.println(isPrime ? "YES" : "NO");
    }
}`
                }
            ]
        },
        {
            id: "chuong-2",
            file: "chuong-2.html",
            title: "Chương 2: Mảng, Chuỗi & Phương Thức",
            summary: "Thao tác với mảng một chiều, lớp String/StringBuilder, định nghĩa phương thức và nạp chồng phương thức (Overloading).",
            topics: [
                {
                    heading: "2.1. Mảng một chiều & Phương thức trong Java",
                    content: "Mảng lưu trữ tập hợp phần tử cùng kiểu có độ dài cố định. Chia nhỏ logic thành các phương thức giúp mã nguồn dễ đọc, dễ kiểm thử và tái sử dụng.",
                    code: `public static int tinhTongMang(int[] arr) {
    int tong = 0;
    for (int x : arr) {
        tong += x;
    }
    return tong;
}`
                },
                {
                    heading: "2.2. Xử lý chuỗi với String và StringBuilder",
                    content: "Đối tượng String là bất biến (immutable); khi nối hoặc sửa chuỗi nhiều lần nên dùng StringBuilder để tối ưu hiệu năng.",
                    code: `String s = "lap trinh java";
StringBuilder sb = new StringBuilder(s.trim().toUpperCase());
System.out.println(sb.toString());`
                }
            ],
            exercises: [
                {
                    id: "C2-E1",
                    level: "Dễ",
                    title: "Độ dài chuỗi sau khi cắt khoảng trắng đầu cuối",
                    prompt: "Nhập một dòng chuỗi s, in ra độ dài chuỗi sau khi gọi trim().",
                    solution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.nextLine();
        System.out.println(s.trim().length());
    }
}`
                },
                {
                    id: "C2-E2",
                    level: "Trung bình",
                    title: "Tổng các phần tử trong mảng",
                    prompt: "Dòng 1 là số phần tử n, dòng 2 là n số nguyên. In ra tổng mảng.",
                    solution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int sum = 0;
        for (int i = 0; i < n; i++) {
            sum += sc.nextInt();
        }
        System.out.println(sum);
    }
}`
                },
                {
                    id: "C2-E3",
                    level: "Khá",
                    title: "Đảo ngược chuỗi",
                    prompt: "Nhập chuỗi s và in ra chuỗi đảo ngược của s.",
                    solution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.nextLine();
        System.out.println(new StringBuilder(s).reverse().toString());
    }
}`
                },
                {
                    id: "C2-E4",
                    level: "Khó",
                    title: "Đếm số lần xuất hiện của giá trị x trong mảng",
                    prompt: "Dòng 1: n và x. Dòng 2: n số nguyên. In ra số lần x xuất hiện.",
                    solution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int x = sc.nextInt();
        int count = 0;
        for (int i = 0; i < n; i++) {
            if (sc.nextInt() == x) count++;
        }
        System.out.println(count);
    }
}`
                }
            ]
        },
        {
            id: "chuong-3",
            file: "chuong-3.html",
            title: "Chương 3: Lập Trình Hướng Đối Tượng (OOP) Cơ Bản",
            summary: "Lớp, đối tượng, constructor, đóng gói (encapsulation), từ khóa this/static và phân biệt tham chiếu đối tượng.",
            topics: [
                {
                    heading: "3.1. Lớp, Đối tượng & Tính đóng gói",
                    content: "Che giấu dữ liệu nội bộ bằng private và cung cấp getter/setter có kiểm soát giúp bảo vệ trạng thái hợp lệ của đối tượng.",
                    code: `class TaiKhoan {
    private String chuTaiKhoan;
    private double soDu;

    public TaiKhoan(String chuTaiKhoan, double soDu) {
        this.chuTaiKhoan = chuTaiKhoan;
        this.soDu = Math.max(0, soDu);
    }

    public double getSoDu() {
        return soDu;
    }
}`
                },
                {
                    heading: "3.2. Constructor, this & Thành phần static",
                    content: "Constructor khởi tạo đối tượng khi gọi new; thành phần static thuộc về lớp và dùng chung cho mọi thể hiện.",
                    code: `class DemDoiTuong {
    static int tongSo = 0;
    public DemDoiTuong() {
        tongSo++;
    }
}`
                }
            ],
            exercises: [
                {
                    id: "C3-E1",
                    level: "Dễ",
                    title: "Tính chu vi hình chữ nhật",
                    prompt: "Nhập chiều dài và chiều rộng (số nguyên), in ra chu vi hình chữ nhật.",
                    solution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int dai = sc.nextInt();
        int rong = sc.nextInt();
        System.out.println(2 * (dai + rong));
    }
}`
                },
                {
                    id: "C3-E2",
                    level: "Trung bình",
                    title: "Xếp loại học lực theo điểm trung bình",
                    prompt: "Nhập điểm trung bình (số thực 0..10), in \"Gioi\" nếu >= 8, \"Kha\" nếu >= 6.5, ngược lại \"Dat\".",
                    solution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        double dtb = sc.nextDouble();
        if (dtb >= 8.0) System.out.println("Gioi");
        else if (dtb >= 6.5) System.out.println("Kha");
        else System.out.println("Dat");
    }
}`
                },
                {
                    id: "C3-E3",
                    level: "Khá",
                    title: "Tính lương nhân viên theo hệ số và phụ cấp",
                    prompt: "Nhập lương cơ bản, hệ số lương và phụ cấp, in ra tổng lương.",
                    solution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        double luongCB = sc.nextDouble();
        double heSo = sc.nextDouble();
        double phuCap = sc.nextDouble();
        System.out.println(luongCB * heSo + phuCap);
    }
}`
                },
                {
                    id: "C3-E4",
                    level: "Khó",
                    title: "Tính điểm trung bình các số đạt (>= 5)",
                    prompt: "Dòng 1 là n, dòng 2 là n số thực. Tính trung bình cộng các số >= 5 (không có thì in 0).",
                    solution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        double sum = 0;
        int count = 0;
        for (int i = 0; i < n; i++) {
            double val = sc.nextDouble();
            if (val >= 5.0) {
                sum += val;
                count++;
            }
        }
        System.out.println(count == 0 ? 0 : sum / count);
    }
}`
                }
            ]
        },
        {
            id: "chuong-4",
            file: "chuong-4.html",
            title: "Chương 4: Kế Thừa, Đa Hình, Lớp Trừu Tượng & Interface",
            summary: "Khai thác extends, super, @Override, abstract class và interface để thiết kế hệ thống linh hoạt, dễ mở rộng.",
            topics: [
                {
                    heading: "4.1. Kế thừa (Inheritance) & Ghi đè phương thức (Overriding)",
                    content: "Lớp con kế thừa thuộc tính và phương thức từ lớp cha qua extends, gọi constructor/phương thức cha bằng super và ghi đè hành vi với @Override.",
                    code: `class NhanVien {
    public double tinhLuong() { return 5000000; }
}

class TruongPhong extends NhanVien {
    @Override
    public double tinhLuong() { return super.tinhLuong() + 3000000; }
}`
                },
                {
                    heading: "4.2. Tính đa hình, Abstract Class & Interface",
                    content: "Tham chiếu kiểu lớp cha hoặc interface có thể trỏ tới nhiều đối tượng lớp con khác nhau và gọi đúng phương thức thực thi lúc chạy (runtime polymorphism).",
                    code: `interface HinhHoc {
    double tinhDienTich();
}

class HinhVuong implements HinhHoc {
    private double canh;
    public HinhVuong(double canh) { this.canh = canh; }
    public double tinhDienTich() { return canh * canh; }
}`
                }
            ],
            exercises: [
                {
                    id: "C4-E1",
                    level: "Dễ",
                    title: "Tính diện tích hình vuông",
                    prompt: "Nhập cạnh a (số nguyên), in ra diện tích hình vuông a * a.",
                    solution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int a = sc.nextInt();
        System.out.println(a * a);
    }
}`
                },
                {
                    id: "C4-E2",
                    level: "Trung bình",
                    title: "Tính thu nhập thực nhận sau thưởng",
                    prompt: "Nhập lương cơ bản và tiền thưởng, in ra tổng thu nhập.",
                    solution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long luong = sc.nextLong();
        long thuong = sc.nextLong();
        System.out.println(luong + thuong);
    }
}`
                },
                {
                    id: "C4-E3",
                    level: "Khá",
                    title: "Tính diện tích hình chữ nhật từ chiều dài và chiều rộng",
                    prompt: "Nhập chiều dài và chiều rộng (số nguyên), in ra diện tích.",
                    solution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int dai = sc.nextInt();
        int rong = sc.nextInt();
        System.out.println(dai * rong);
    }
}`
                },
                {
                    id: "C4-E4",
                    level: "Khó",
                    title: "Tìm giá trị lớn nhất trong mảng đối tượng điểm",
                    prompt: "Dòng 1 là n, dòng 2 là n số nguyên. In ra giá trị lớn nhất.",
                    solution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int max = sc.nextInt();
        for (int i = 1; i < n; i++) {
            int val = sc.nextInt();
            if (val > max) max = val;
        }
        System.out.println(max);
    }
}`
                }
            ]
        },
        {
            id: "chuong-5",
            file: "chuong-5.html",
            title: "Chương 5: Collections Framework, Generics & Xử Lý Ngoại Lệ",
            summary: "Làm việc với List, Set, Map, Generics và cơ chế try - catch - finally, throw/throws trong Java.",
            topics: [
                {
                    heading: "5.1. Collections (ArrayList, HashSet, HashMap) & Generics",
                    content: "Generics đảm bảo an toàn kiểu dữ liệu tại thời điểm biên dịch; ArrayList lưu danh sách có thứ tự, HashSet loại bỏ phần tử trùng, HashMap lưu cặp khóa - giá trị.",
                    code: `import java.util.HashMap;

HashMap<String, Integer> diemSV = new HashMap<>();
diemSV.put("241A010748", 9);
System.out.println(diemSV.get("241A010748"));`
                },
                {
                    heading: "5.2. Xử lý ngoại lệ (Exception Handling)",
                    content: "Sử dụng try-catch-finally để bắt lỗi runtime như chia cho 0, sai định dạng số hoặc truy cập ngoài chỉ số mảng mà không làm sập chương trình.",
                    code: `try {
    int kq = 10 / 2;
    System.out.println(kq);
} catch (ArithmeticException ex) {
    System.out.println("Lỗi chia cho 0");
} finally {
    System.out.println("Hoàn tất khối xử lý");
}`
                }
            ],
            exercises: [
                {
                    id: "C5-E1",
                    level: "Dễ",
                    title: "Đếm số phần tử của danh sách",
                    prompt: "Nhập số nguyên n, in ra n.",
                    solution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        System.out.println(n);
    }
}`
                },
                {
                    id: "C5-E2",
                    level: "Trung bình",
                    title: "Tính tổng các số dương trong danh sách",
                    prompt: "Dòng 1 là n, dòng 2 là n số nguyên. Tính tổng các số > 0.",
                    solution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long sum = 0;
        for (int i = 0; i < n; i++) {
            int x = sc.nextInt();
            if (x > 0) sum += x;
        }
        System.out.println(sum);
    }
}`
                },
                {
                    id: "C5-E3",
                    level: "Khá",
                    title: "Đếm số phần tử chia hết cho 3",
                    prompt: "Dòng 1 là n, dòng 2 là n số nguyên. Đếm số lượng phần tử chia hết cho 3.",
                    solution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int count = 0;
        for (int i = 0; i < n; i++) {
            if (sc.nextInt() % 3 == 0) count++;
        }
        System.out.println(count);
    }
}`
                },
                {
                    id: "C5-E4",
                    level: "Khó",
                    title: "Tính hiệu số lớn nhất và nhỏ nhất",
                    prompt: "Dòng 1 là n, dòng 2 là n số nguyên. In ra (max - min).",
                    solution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int first = sc.nextInt();
        int min = first, max = first;
        for (int i = 1; i < n; i++) {
            int x = sc.nextInt();
            if (x < min) min = x;
            if (x > max) max = x;
        }
        System.out.println(max - min);
    }
}`
                }
            ]
        },
        {
            id: "chuong-6",
            file: "chuong-6.html",
            title: "Chương 6: File I/O, Luồng (Streams) & Ứng Dụng Thực Tế",
            summary: "Đọc/ghi dữ liệu văn bản, Java Stream API, Lambda expression và đóng gói bài toán thực hành.",
            topics: [
                {
                    heading: "6.1. Đọc ghi dữ liệu & Try-with-resources",
                    content: "Sử dụng try-with-resources với BufferedReader/PrintWriter hoặc Scanner/File để tự động đóng tài nguyên luồng sau khi thao tác.",
                    code: `import java.io.*;

try (BufferedWriter bw = new BufferedWriter(new StringWriter())) {
    bw.write("Ghi dữ liệu an toàn trong Java");
    bw.flush();
}`
                },
                {
                    heading: "6.2. Lambda & Stream API cơ bản",
                    content: "Stream API hỗ trợ lọc (filter), ánh xạ (map), tính tổng hoặc thu thập dữ liệu ngắn gọn trên tập hợp.",
                    code: `import java.util.*;

List<Integer> nums = Arrays.asList(1, 2, 3, 4, 5, 6);
long soChan = nums.stream().filter(x -> x % 2 == 0).count();
System.out.println("Số lượng chẵn: " + soChan);`
                }
            ],
            exercises: [
                {
                    id: "C6-E1",
                    level: "Dễ",
                    title: "In thông điệp chào mừng chuẩn hóa",
                    prompt: "Nhập tên n, in ra \"Hello \" + n.",
                    solution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String n = sc.nextLine().trim();
        System.out.println("Hello " + n);
    }
}`
                },
                {
                    id: "C6-E2",
                    level: "Trung bình",
                    title: "Đếm số chẵn trong dãy n số",
                    prompt: "Dòng 1 là n, dòng 2 là n số nguyên. In ra số lượng số chẵn.",
                    solution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int count = 0;
        for (int i = 0; i < n; i++) {
            if (sc.nextInt() % 2 == 0) count++;
        }
        System.out.println(count);
    }
}`
                },
                {
                    id: "C6-E3",
                    level: "Khá",
                    title: "Tính tổng bình phương các số nguyên",
                    prompt: "Dòng 1 là n, dòng 2 là n số nguyên. Tính tổng x*x của các phần tử.",
                    solution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long sum = 0;
        for (int i = 0; i < n; i++) {
            long x = sc.nextLong();
            sum += x * x;
        }
        System.out.println(sum);
    }
}`
                },
                {
                    id: "C6-E4",
                    level: "Khó",
                    title: "Kiểm tra mảng có tăng dần nghiêm ngặt hay không",
                    prompt: "Dòng 1 là n, dòng 2 là n số nguyên. In \"YES\" nếu tăng dần nghiêm ngặt, ngược lại \"NO\".",
                    solution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        boolean ok = true;
        for (int i = 1; i < n; i++) {
            if (a[i] <= a[i - 1]) {
                ok = false;
                break;
            }
        }
        System.out.println(ok ? "YES" : "NO");
    }
}`
                }
            ]
        }
    ],

    defaultPracticeExercises: [
        {
            id: "EX-101",
            title: "Kiểm tra số chẵn hay lẻ",
            level: "Dễ",
            category: "Kiểm tra",
            description: "Nhập một số nguyên n. In ra \"Chan\" nếu n chia hết cho 2, ngược lại in \"Le\".",
            sampleCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        System.out.println(n % 2 == 0 ? "Chan" : "Le");
    }
}`,
            tests: [
                { input: "4", expected: "Chan" },
                { input: "7", expected: "Le" },
                { input: "0", expected: "Chan" },
                { input: "-2", expected: "Chan" },
                { input: "-9", expected: "Le" }
            ]
        },
        {
            id: "EX-102",
            title: "Tính tổng từ 1 đến N",
            level: "Dễ",
            category: "Kiểm tra",
            description: "Nhập số nguyên dương n. Tính tổng các số nguyên từ 1 đến n.",
            sampleCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long n = sc.nextLong();
        System.out.println(n * (n + 1) / 2);
    }
}`,
            tests: [
                { input: "1", expected: "1" },
                { input: "5", expected: "15" },
                { input: "10", expected: "55" },
                { input: "100", expected: "5050" },
                { input: "3", expected: "6" }
            ]
        },
        {
            id: "EX-201",
            title: "Tìm số lớn nhất trong 3 số",
            level: "Trung bình",
            category: "Thi",
            description: "Nhập 3 số nguyên a, b, c. In ra số lớn nhất trong 3 số.",
            sampleCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int a = sc.nextInt();
        int b = sc.nextInt();
        int c = sc.nextInt();
        System.out.println(Math.max(a, Math.max(b, c)));
    }
}`,
            tests: [
                { input: "1 5 3", expected: "5" },
                { input: "10 2 8", expected: "10" },
                { input: "-5 -2 -9", expected: "-2" },
                { input: "7 7 7", expected: "7" },
                { input: "0 100 50", expected: "100" }
            ]
        },
        {
            id: "EX-202",
            title: "Tính tổng các phần tử của mảng",
            level: "Trung bình",
            category: "Thi",
            description: "Nhập n và n số nguyên của mảng, in ra tổng các phần tử.",
            sampleCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long sum = 0;
        for (int i = 0; i < n; i++) {
            sum += sc.nextInt();
        }
        System.out.println(sum);
    }
}`,
            tests: [
                { input: "3\n1 2 3", expected: "6" },
                { input: "4\n10 20 30 40", expected: "100" },
                { input: "2\n-5 5", expected: "0" },
                { input: "1\n99", expected: "99" },
                { input: "5\n2 2 2 2 2", expected: "10" }
            ]
        },
        {
            id: "EX-301",
            title: "Đảo ngược chuỗi ký tự",
            level: "Khó",
            category: "Thi",
            description: "Nhập chuỗi s và in ra chuỗi đảo ngược của s.",
            sampleCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.nextLine();
        System.out.println(new StringBuilder(s).reverse().toString());
    }
}`,
            tests: [
                { input: "java", expected: "avaj" },
                { input: "hello", expected: "olleh" },
                { input: "12345", expected: "54321" },
                { input: "abc", expected: "cba" },
                { input: "x", expected: "x" }
            ]
        },
        {
            id: "EX-302",
            title: "Tính giai thừa số nguyên N (0 <= N <= 12)",
            level: "Khó",
            category: "Thi",
            description: "Nhập số nguyên n (0 <= n <= 12). In ra n! (0! = 1).",
            sampleCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long gt = 1;
        for (int i = 2; i <= n; i++) {
            gt *= i;
        }
        System.out.println(gt);
    }
}`,
            tests: [
                { input: "0", expected: "1" },
                { input: "1", expected: "1" },
                { input: "4", expected: "24" },
                { input: "5", expected: "120" },
                { input: "6", expected: "720" }
            ]
        }
    ]
};