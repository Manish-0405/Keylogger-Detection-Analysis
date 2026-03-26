import psutil
from datetime import datetime

def get_running_processes():
    """
    Gathers a list of all running processes with extended details.
    """
    process_list = []
    # Add 'username', 'cmdline', and 'create_time' to the attributes we want to fetch
    attributes = ['pid', 'name', 'exe', 'cpu_percent', 'username', 'cmdline', 'create_time']
    
    for proc in psutil.process_iter(attrs=attributes):
        try:
            # Get process info, handle cases where cmdline might be empty
            proc_info = proc.info
            cmdline = ' '.join(proc_info['cmdline']) if proc_info['cmdline'] else ''
            
            # Convert create_time (timestamp) to a readable string
            create_time_str = datetime.fromtimestamp(proc_info['create_time']).strftime('%Y-%m-%d %H:%M:%S')

            process_data = {
                "pid": proc_info['pid'],
                "name": proc_info['name'],
                "path": proc_info['exe'],
                "cpuUsage": proc_info['cpu_percent'],
                "username": proc_info['username'],
                "cmdline": cmdline,
                "createTime": create_time_str
            }
            process_list.append(process_data)
        except (psutil.NoSuchProcess, psutil.AccessDenied, psutil.ZombieProcess):
            # Gracefully ignore processes that we can't access
            pass
    return process_list
