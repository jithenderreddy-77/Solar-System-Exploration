
def check_braces(filename):
    stack = []
    with open(filename, 'r') as f:
        lines = f.readlines()
    
    for i, line in enumerate(lines):
        for char in line:
            if char == '{':
                stack.append(i + 1)
            elif char == '}':
                if not stack:
                    print('Line ' + str(i + 1) + ': Unmatched } found')
                    return
                stack.pop()
    
    if stack:
        print('Unmatched { found at lines: ' + str(stack))
    else:
        print('Braces balanced')

check_braces('script.js')

