---
title: "chell commands"
sidebar_label: "Commands"
description: "Every chell command, with its options and examples, from the help of chell itself."
custom_edit_url: null
mdx:
  format: md
---

<!-- Written by scripts/import-docs.mjs from the help of @fnndsc/chell. Do not edit it here. -->

# chell commands

This is what `chell` says about itself when you type `help`. The same commands work in the console of ARGUS. To read about one command there, type `help` and its name, such as `help upload`. `apropos` finds a command by a word.

## Navigation {#section-navigation}

Move around ChRIS's filesystem, including the /proc and /net projections.

| Command | What it does |
| --- | --- |
| [`ls`](#ls) | List directory contents |
| [`cd`](#cd) | Change current working directory |
| [`pwd`](#pwd) | Print current working directory |
| [`tree`](#tree) | Display directory tree structure |
| [`du`](#du) | Display disk usage statistics (mimics Linux du) |
| [`cubepath`](#cubepath) | Where each series under a PACS path lives in CUBE |

### `ls` {#ls}

```text
USAGE
  ls [-l1hfrdaA] [--sort <field>] [path…]

DESCRIPTION
  List the folders and files of ChRIS's filesystem: the working directory, or
  each path given (a wildcard matches paths). Several paths list files first,
  together, then each folder under its own name. The long format shows feed
  and plugin instance titles, and numbers each row with the handle an index
  names it by (@FIL2).

OPTIONS
  [path…]           What to list; the working directory when none is given
  -l                Long format: detail, feed and plugin titles, each row numbered
  -1                One entry per line
  -h                Human-readable sizes (with -l)
  -f, --refresh     Read afresh, past the cache
  -r, --reverse     Reverse the sort
  -d                List a folder itself, not its contents
  -a, --all         Taken: nothing in a listing is hidden
  -A, --almost-all  Taken: nothing in a listing is hidden
  --sort <field>    Sort by (name, size, date, owner)

EXAMPLES
  ls                    # List current directory
  ls -l                 # Long format with titles
  ls -lh                # Long format with human sizes
  ls -f                 # Force refresh from server
  ls /home/user/data    # List specific directory
  ls *.txt              # List matching files (wildcard)
  ls --sort=size -r     # Sort by size, reversed
  ls data -l            # Options may follow the paths

  # Long format shows feed and plugin instance titles:
  # d user 0  2025-05-18  feed_875           Brain MRI Analysis
  # d user 0  2025-05-18  pl-dircopy_33314   pl-dircopy v2.1.2
```

### `cd` {#cd}

```text
USAGE
  cd [path]

DESCRIPTION
  Moves the session to a folder of ChRIS's filesystem, the /proc and /net
  projections included. A link is entered at its target. With no path cd goes
  home; cd - goes back to the folder before.

OPTIONS
  [path]  Where to go: a folder, .., ~, or - for the last; home when none is given

EXAMPLES
  cd /home/user/data    # Absolute path
  cd experiments        # Relative path
  cd ..                 # Parent directory
  cd ~                  # Home directory
  cd -                  # The folder before
  cd                    # Home directory
```

### `pwd` {#pwd}

```text
USAGE
  pwd [--title]

DESCRIPTION
  Prints where the session stands in ChRIS's filesystem. --title shows each
  feed and plugin instance folder by its title instead.

OPTIONS
  --title  Replace feed_XXXX and pl-<name>_XXXX with titles in path

EXAMPLES
  pwd                  # Show actual path
  pwd --title          # Show path with feed/plugin titles

  # Example output:
  # pwd
  # /home/chris/feeds/feed_2326/pl-dircopy_176660/data

  # pwd --title
  # /home/chris/feeds/Brain MRI Analysis/dircopy v2.1.1/data
```

### `tree` {#tree}

```text
USAGE
  tree [--follow] [--path] [--dirs] [--dirpath] [path]

DESCRIPTION
  Draws a folder of ChRIS's filesystem and everything under it as a tree, with
  the total size and the number of items; or, with --path or --dirpath, lists
  one full path per line. The working directory when no path is given.

OPTIONS
  [path]     The folder to draw; the working directory when none is given
  --follow   Follow symbolic links when traversing
  --path     Emit one full path per entry (grep-friendly, no tree art)
  --dirs     Show directories only
  --dirpath  Emit one full directory path per line

EXAMPLES
  tree                  # Tree of current directory
  tree /home/user/data  # Tree of specific path
  tree --follow         # Follow symbolic links
  tree --path           # One path per line, no decoration
  tree --dirs           # Directory hierarchy only
  tree --dirpath        # One directory path per line
```

### `du` {#du}

```text
USAGE
  du [-hsacS] [--max-depth <N>] [path…]

DESCRIPTION
  Says how much of ChRIS's filesystem each folder under a path takes, its
  subfolders included, as Linux du does: the working directory when no path is
  given, each path given otherwise (a wildcard matches paths). A file is its
  own size.

OPTIONS
  [path…]               What to measure; the working directory when none is given
  -h, --human-readable  Print sizes in human readable format
  -s, --summarize       Display only total for each argument
  -a, --all             Show counts for all files, not just directories
  -c, --total           Produce a grand total
  -S, --separate-dirs   Do not include size of subdirectories
  -d, --max-depth <N>   Print total only if N or fewer levels below

EXAMPLES
  du                    # Disk usage of current directory
  du -h                 # Human-readable sizes (1K, 234M, 2G)
  du -s /home/user/data # Summary only for specified path
  du -a                 # Show all files, not just directories
  du -c                 # Show grand total at end
  du -d 2               # Max depth of 2 levels
  du -sh                # Human-readable summary
```

### `cubepath` {#cubepath}

```text
USAGE
  cubepath [--retry] [--pacsserver <id>] <path…>

DESCRIPTION
  Show CUBE FS path and file count for each series under a PACS VFS path. Zero
  files = not pulled.

OPTIONS
  <path…>            A PACS path: a query, a study or a series under /net/pacs/queries
  --pacsserver <id>  Override PACS server (default: context PACSserver)
  --retry            Ask again, a few times, for a series not yet in CUBE

EXAMPLES
  # All series under a query
  cubepath /net/pacs/queries/AccessionNumber:12345678_qid:2661

  # All series under a study
  cubepath /net/pacs/queries/AccessionNumber:12345678_qid:2661/Study_1.2.3_Brain_MRI

  # Single series
  cubepath /net/pacs/queries/AccessionNumber:12345678_qid:2661/Study_1.2.3/Series_1.2.3.4_AX_T2
```

## Files {#section-files}

Read, write, copy and move files and folders; upload from and download to this machine.

| Command | What it does |
| --- | --- |
| [`cat`](#cat) | Display file contents |
| [`edit`](#edit) | Edit a ChRIS file in $EDITOR |
| [`rm`](#rm) | Remove files or directories |
| [`cp`](#cp) | Copy files or directories (supports wildcards and multiple sources) |
| [`mv`](#mv) | Move or rename files or directories (supports wildcards and multiple sources) |
| [`touch`](#touch) | Create empty files or files with content |
| [`config`](#config) | Write a small configuration document into the user's CUBE home |
| [`mkdir`](#mkdir) | Create directories |
| [`rmdir`](#rmdir) | Remove empty directories |
| [`upload`](#upload) | Upload local files, directories, or glob matches to ChRIS |
| [`download`](#download) | Download ChRIS files or folders to this machine |
| [`wc`](#wc) | Count lines, words and bytes |
| [`head`](#head) | The first lines |
| [`tail`](#tail) | The last lines |
| [`sort`](#sort) | Lines in order |
| [`uniq`](#uniq) | Fold adjacent equal lines to one |
| [`cut`](#cut) | Keep fields or characters of each line |
| [`file`](#file) | What a file is, by its first bytes |
| [`find`](#find) | Walk folders and print the paths an expression selects |
| [`grep`](#grep) | Keep the lines, or the rows of a numbered listing, that match |

### `cat` {#cat}

```text
USAGE
  cat [--binary] [--no-highlight] [--highlight[=<language>]] <files…>

DESCRIPTION
  Display file contents, with terminal syntax highlighting for recognized text
  formats. Several files print in order, one after another. A file with a
  binary extension (.dcm, .png, .zip, ...) is written byte for byte; a path
  through a link reads what it points at.

OPTIONS
  <files…>                  The files to print, in order
  --binary                  Force byte-for-byte binary output
  --highlight[=<language>]  Force highlighting: in a cli-highlight language such as python, typescript, or sql; given none, inferred from the filename or content
  --no-highlight            Disable automatic syntax highlighting (wins over --highlight)

EXAMPLES
  cat file.txt                    # Display single file
  cat analysis.py                 # Auto-highlight Python in a terminal
  cat source --highlight=python   # Force Python highlighting without filename inference
  cat config.json --no-highlight  # Display raw text
  cat file1 file2                 # Display multiple files
```

### `edit` {#edit}

```text
USAGE
  edit <file>

DESCRIPTION
  Edit a ChRIS file in $EDITOR: fetches it, opens it, and saves it back on
  write. Uses $EDITOR (or $VISUAL, or vi as fallback). Does nothing if the
  file is unchanged on exit. On save it deletes the original and re-uploads:
  the file path is preserved, its ID changes. On upload failure the edited
  content is preserved in /tmp.

OPTIONS
  <file>  The ChRIS file to edit

EXAMPLES
  edit /home/chris/uploads/config.yaml
  edit notes.txt
  EDITOR=nano edit report.json
```

### `rm` {#rm}

```text
USAGE
  rm [-rRfiI] <paths…>

DESCRIPTION
  Removes each path from ChRIS's filesystem (a wildcard matches paths). A
  folder goes only with -r, with all it holds. A link is removed itself, never
  what it points at. With -i each removal is asked first; with -I one question
  covers the whole list. Every target is fixed before any question, so a cd
  while one is open moves nothing.

OPTIONS
  <paths…>           What to remove: files, or folders with -r; a wildcard matches paths
  -r, --recursive    Remove folders and all they hold (without it a folder is "Is a directory")
  -R                 The same as -r
  -f, --force        Force removal: a path not there is fine
  -i, --interactive  Ask before every removal
  -I                 Ask ONCE for the whole list, naming how many

EXAMPLES
  rm file.txt           # Remove single file
  rm file1 file2        # Remove multiple files
  rm *.json             # Remove all .json files (wildcard)
  rm -i *.log           # Prompt before removing each .log file
  rm -r directory/      # Remove directory recursively
  rm -rf temp_*         # Force remove all temp_* dirs
  rm -- --weird-name    # Remove file starting with --
  rm -- -dash-file      # Remove file starting with -
```

### `cp` {#cp}

```text
USAGE
  cp [-rt] [--target-directory <dir>] <paths…>

DESCRIPTION
  Copies files or folders within ChRIS's filesystem: the last operand is the
  destination, and several sources want a folder there. Given only a source,
  the destination is asked for. A path through a link is the link's target: a
  copy into a linked folder lands in the folder it points at. PACS sources: a
  /net/pacs/queries/... source names query results, not stored files, and cp
  materializes the series: if its DICOMs are not yet in CUBE it fires a PACS
  retrieve and waits for them to land (the same engine as pull), then copies
  the landed files to the destination. A series already fully in CUBE is
  copied without a retrieve.

OPTIONS
  <paths…>                  The sources, then the destination; a lone source asks where it goes
  -r, --recursive           Recursive copy (for directories)
  -t                        Every operand is a source; asks for the target directory, and the answer must be one
  --target-directory <dir>  Every operand is a source; copy into this directory

EXAMPLES
  cp file.txt copy.txt              # Copy single file
  cp -r dir1/ dir2/                 # Copy directory recursively
  cp file1 file2 file3 dest/        # Copy multiple files
  cp uploads/*.txt backup/          # Copy with wildcard
  cp --target-directory backup/ a b # Copy several into one folder
  cp -t a.txt b.txt                 # Ask which folder they go to
  cp "file with spaces.txt" dest/   # Use quotes for spaces
  cp -r /net/pacs/queries/AccessionNumber:123_qid:7/Study_1.2.3_Head/Series_1.2.3.4_AX_T2 results/
                                    # Retrieve-if-needed, then copy the series
```

### `mv` {#mv}

```text
USAGE
  mv [-t] [--target-directory <dir>] <paths…>

DESCRIPTION
  Moves or renames files or folders within ChRIS's filesystem: the last
  operand is the destination, and into a folder it names an entry keeps its
  name. Given only a source, the destination is asked for. A link is moved as
  itself, never what it points at; a destination through a link lands in the
  folder it points at.

OPTIONS
  <paths…>                  The sources, then the destination; a lone source asks where it goes
  -t                        Every operand is a source; asks for the target directory, and the answer must be one
  --target-directory <dir>  Every operand is a source; move into this directory

EXAMPLES
  mv old.txt new.txt                # Rename file
  mv dir1/ dir2/                    # Move directory into dir2
  mv file.txt /home/user/archive/   # Move into existing directory
  mv file1 file2 file3 dest/        # Move multiple files
  mv uploads/* backup/              # Move with wildcard
  mv --target-directory backup/ a b # Move several into one folder
  mv -t a.txt b.txt                 # Ask which folder they go to
  mv "file with spaces.txt" dest/   # Use quotes for spaces
```

### `touch` {#touch}

```text
USAGE
  touch [--withContents <string>] [--withContentsFromFile <file>] <paths…>

DESCRIPTION
  Makes each file in ChRIS's filesystem: a file already there is left as it
  is, a missing one is made empty. With --withContents or
  --withContentsFromFile the first file is written whole with that text. A
  path through a link is written where the link points. touch makes no folders
  (mkdir -p does).

OPTIONS
  <paths…>                       The files to make; with text, only the first takes it
  --withContents <string>        Create the file with this text inline
  --withContentsFromFile <file>  Create the file with the text of a file on this machine

EXAMPLES
  touch file.txt                                   # Create empty file
  touch --withContents "Hello!" greeting.txt       # Create file with string
  touch --withContentsFromFile template.json config.json  # Create from local file
```

### `config` {#config}

```text
USAGE
  config <write <path> <content>>

DESCRIPTION
  Write a small configuration document into the user's CUBE home (the durable
  layer: argus desktops, surface preferences). Reads travel the ordinary cat.
  Documents are notes, not datasets: 256KB limit.

OPTIONS
  SUBCOMMANDS:
    write  Write a configuration document
      <path>     Where the document goes in ChRIS
      <content>  The document, base64-encoded

EXAMPLES
  config write ~/.config/argus/desktops/quad.desk dmlldyBmaWxlcwo=   # a saved argus desktop
  cat ~/.config/argus/desktops/quad.desk                             # reading one back
```

### `mkdir` {#mkdir}

```text
USAGE
  mkdir [-p] <paths…>

DESCRIPTION
  Makes each folder in ChRIS's filesystem. Without -p, as on Linux: a missing
  parent is "No such file or directory" and an existing folder is "File
  exists". A path through a link is made where the link points. Under
  /proc/tags a folder is a tag.

OPTIONS
  <paths…>       The folders to make
  -p, --parents  Make missing parents too, and take a folder already there as done

EXAMPLES
  mkdir newdir               # Create single directory
  mkdir dir1 dir2            # Create multiple directories
  mkdir -p experiments/run1  # Create nested directory, parents included
  mkdir /proc/tags/urgent    # Make a tag (setfattr hangs it on a feed)
```

### `rmdir` {#rmdir}

```text
USAGE
  rmdir <paths…>

DESCRIPTION
  Removes each folder only when it is empty, as on Linux: one that holds
  anything is "Directory not empty". Under /proc/tags a folder is a tag: rmdir
  deletes a tag no feed wears.

OPTIONS
  <paths…>  The empty folders to remove; a wildcard matches paths

EXAMPLES
  rmdir scratch              # Remove an empty folder
  rmdir /proc/tags/old       # Delete a tag no feed wears
```

### `upload` {#upload}

```text
USAGE
  upload [--jobs <N>] <source> <destination>

DESCRIPTION
  Upload local files, directories, or glob matches to ChRIS with progress
  tracking. A progress bar shows the file count and percentage complete, the
  estimated time remaining (ETA) and the data transferred; summary statistics
  follow the upload. The files of a folder move 8 at a time (-j N, or the
  session variable TRANSFER_JOBS, says how many, 1 to 32); a file that fails
  is tried once more, the rest continue, and the summary names each that
  failed.

OPTIONS
  <source>        What to upload from this machine's disk: a file, a folder, or a wildcard chili matches there
  <destination>   The ChRIS folder it goes into
  -j, --jobs <N>  Move N files at once, 1 to 32 (1 is one at a time); without it $TRANSFER_JOBS, else 8

EXAMPLES
  upload ~/data/file.csv /home/user/uploads/
  upload ~/Pictures/earthandmoon* .
  upload ./results/ ~/data/
  upload ~/experiment/data /home/user/projects/
  upload -j 1 ./results/ ~/data/  # one at a time
```

### `download` {#download}

```text
USAGE
  download [-f] [--jobs <N>] <source…> <destination>

DESCRIPTION
  Download a ChRIS file, folder, or the paths a wildcard matches to the local
  filesystem with progress tracking: files, ETA, bytes transferred. Several
  sources, typed or matched, go together into one folder. The files of a
  folder move 8 at a time (-j N, or the session variable TRANSFER_JOBS, says
  how many, 1 to 32); a file that fails is tried once more, the rest continue,
  and the summary names each that failed. Under a daemon the files are handed
  to the surface, which puts them on its own disk or in a browser's downloads.

OPTIONS
  <source…>       What to download: a ChRIS file or folder; a wildcard matches paths
  <destination>   Where it goes on this machine's disk; several sources go into one folder
  -f, --force     Overwrite local paths that exist
  -j, --jobs <N>  Move N files at once, 1 to 32 (1 is one at a time); without it $TRANSFER_JOBS, else 8

EXAMPLES
  download /home/user/data ./data
  download /home/user/results/*.nii ./results/
  download /feeds/feed_123 ./downloads -f
  download -j 16 /home/user/uploads/study ./study
  TRANSFER_JOBS=1; download /home/user/uploads/study ./study  # one at a time
```

### `wc` {#wc}

```text
USAGE
  wc [-lwcm] [files…]

DESCRIPTION
  Counts what is piped in, else each file named (- is the pipe), with a total
  for more than one. With no flag it counts lines, words and bytes; one count
  of the pipe prints the number alone. It runs in the session, on every
  surface; a flag it does not take is refused, and command wc runs the system
  wc.

OPTIONS
  [files…]     ChRIS files to read, in order (a wildcard matches paths; - is the pipe); the pipe when none is named
  -l, --lines  Count lines
  -w, --words  Count words
  -c, --bytes  Count bytes
  -m, --chars  Count characters

EXAMPLES
  find /proc/jobs -plugin pl-dylld | wc -l
  wc -l notes.txt
  cat a.csv | wc
```

### `head` {#head}

```text
USAGE
  head [--lines <count>] [--bytes <count>] [files…]

DESCRIPTION
  Prints the first ten lines of what is piped in, else of each file named
  (under ==> name <== for more than one). -N is -n N; -n -N prints all but the
  last N; -c N prints the first N bytes. It runs in the session, on every
  surface; a flag it does not take is refused, and command head runs the
  system head.

OPTIONS
  [files…]             ChRIS files to read, in order (a wildcard matches paths; - is the pipe); the pipe when none is named
  -n, --lines <count>  The first N lines (-N says the same); -n -N: all but the last N
  -c, --bytes <count>  The first N bytes; -c -N: all but the last N

EXAMPLES
  ls -l | head -n 5
  head -3 notes.txt
  head -c 100 notes.txt
```

### `tail` {#tail}

```text
USAGE
  tail [-f] [--lines <count>] [--bytes <count>] [files…]

DESCRIPTION
  Prints the last ten lines of what is piped in, else of each file named
  (under ==> name <== for more than one). -N is -n N; -n +N prints from line N
  on; -c N prints the last N bytes, -c +N from byte N on. -f is taken but
  cannot follow: a ChRIS file or a pipe is read once and its last lines shown,
  and tail says so. It runs in the session, on every surface; a flag it does
  not take is refused, and command tail runs the system tail.

OPTIONS
  [files…]             ChRIS files to read, in order (a wildcard matches paths; - is the pipe); the pipe when none is named
  -n, --lines <count>  The last N lines (-N says the same); -n +N: from line N to the end
  -c, --bytes <count>  The last N bytes; -c +N: from byte N to the end
  -f, --follow         Taken: the text is read once and its last lines shown; a ChRIS file or a pipe is not followed

EXAMPLES
  cat /proc/jobs/feed_12/pl-dircopy_40/log | tail -n 20
  tail -n +2 a.csv
  tail -c 64 notes.txt
```

### `sort` {#sort}

```text
USAGE
  sort [-rnhVfu] [--key <N[,M]>] [--field-separator <C>] [files…]

DESCRIPTION
  Sorts the lines of what is piped in, else of the files named, stably: as
  text, or by number (-n), by human size (-h: 2K < 1M < 3G) or by version (-V:
  v2 < v10). -k compares fields N to M (to the end without M), split at -t C
  or at runs of blanks. It runs in the session, on every surface; a flag it
  does not take, or a key with its own options (-k2n), is refused, and command
  sort runs the system sort.

OPTIONS
  [files…]                   ChRIS files to read, in order (a wildcard matches paths; - is the pipe); the pipe when none is named
  -r, --reverse              Reverse the order
  -n, --numeric-sort         Compare by number
  -h, --human-numeric-sort   Compare human sizes: 2K < 1M < 3G
  -V, --version-sort         Compare versions: runs of digits as numbers (v2 < v10)
  -f, --ignore-case          Ignore case
  -u, --unique               One of each equal line
  -k, --key <N[,M]>          Compare fields N to M (to the end without M)
  -t, --field-separator <C>  Fields split at C, not at runs of blanks

EXAMPLES
  find /proc/jobs -status finishedWithError | sort
  cat a.csv | sort -t , -k 2 -n
  du -h | sort -h
  ls | sort -V
```

### `uniq` {#uniq}

```text
USAGE
  uniq [-cdui] [file]

DESCRIPTION
  Folds each run of equal adjacent lines to one, of what is piped in or of one
  file. Sort first to fold every equal line. It runs in the session, on every
  surface; a flag it does not take, or an output file, is refused, and command
  uniq runs the system uniq.

OPTIONS
  [file]             A ChRIS file to read (- is the pipe); the pipe when none is named
  -c, --count        Prefix each with its count
  -d, --repeated     Only repeated lines
  -u, --unique       Only lines never repeated
  -i, --ignore-case  Ignore case

EXAMPLES
  cut -d , -f 1 a.csv | sort | uniq -c
  ls | uniq
```

### `cut` {#cut}

```text
USAGE
  cut [-s] [--fields <LIST>] [--characters <LIST>] [--bytes <LIST>] [--delimiter <C>] [files…]

DESCRIPTION
  Keeps the fields (split at -d C, a tab when not said) or the characters LIST
  names, of each line piped in or of the files named. A LIST is N, N-M, N- or
  -M, joined by commas; -b is -c. -s drops a line with no delimiter. It runs
  in the session, on every surface; a flag it does not take is refused, and
  command cut runs the system cut.

OPTIONS
  [files…]                 ChRIS files to read, in order (a wildcard matches paths; - is the pipe); the pipe when none is named
  -f, --fields <LIST>      Keep these fields
  -c, --characters <LIST>  Keep these characters
  -b, --bytes <LIST>       Keep these characters (as -c)
  -d, --delimiter <C>      The field delimiter (a tab when not said)
  -s, --only-delimited     Only lines that hold the delimiter

EXAMPLES
  cut -d , -f 1,3 a.csv
  ls | cut -c 1-8
```

### `file` {#file}

```text
USAGE
  file <path…>

DESCRIPTION
  Reads a CFS file's head and names it by its magic: DICOM, NIfTI, gzip, PNG,
  JPEG, PDF, ZIP, JSON, text and more, with its size.

OPTIONS
  <path…>  The ChRIS files to name; a wildcard matches paths

EXAMPLES
  file 0001.dcm
  file ~/data/*
```

### `find` {#find}

```text
USAGE
  find [path...] [expression]

DESCRIPTION
  Walk from each path (. when none) and print the paths the expression
  selects. Tests and actions join by implicit AND, -o, ! (or -not) and
  parentheses. A starting point is walked where the store keeps it, so a run's
  data path and a link named on the line are walked at their target; links met
  below it are not followed. Folders are read from the listing cache, so a
  tree already seen is walked without asking CUBE; /proc/jobs is answered
  whole from the session's job index. A long walk says how far it has got;
  Ctrl-C stops it and says where. Tests: -name PATTERN and -iname PATTERN (the
  entry's name matches a shell pattern; -iname ignores case); -path PATTERN
  and -ipath PATTERN (the printed path matches; * crosses /); -type f|d|l (a
  file, a folder, a link); -newermt DATE (changed after DATE: 2026-10-10, or
  an ISO time); -status PATTERN (a job's or feed's status in /proc/jobs:
  finishedWithError, started, ...); -plugin PATTERN (the plugin a job ran in
  /proc/jobs: pl-dircopy, 'pl-dy*'); -pipeline PATTERN (the pipeline whose run
  made a job in /proc/jobs; '' is a direct run); -workflow ID (the pipeline
  run that made a job in /proc/jobs). Options: -maxdepth N and -mindepth N
  (descend at most N levels; test only from level N). Actions: -print (the
  default) and -print0 (end each path with NUL).

EXAMPLES
  find ~ -name '*.nii'
  find ~/feeds -maxdepth 2 -type d
  find . -name '*.json' -o -name '*.csv'
  find /proc/jobs -plugin pl-dircopy -status finishedWithError
  find /proc/jobs -maxdepth 1 -newermt 2026-10-10
```

### `grep` {#grep}

```text
USAGE
  grep [-ivwEFcnlohHr] [--regexp <pattern>] [--color[=<when>]] [--after-context <N>] [--before-context <N>] [--context <N>] [pattern] [files…]

DESCRIPTION
  Filters text, or a numbered listing keeping its handles. Fed a numbered
  listing (piped in, or the held one when nothing is piped), grep keeps rows:
  a matching row stays with the rows above it, a matched group keeps all of
  its rows, and every kept row keeps its handle (@SER41 stays @SER41). What it
  kept becomes the listing @ and ${listing} name; -c counts and changes
  nothing. A pattern matches a study's and a patient's own text too: grep -i
  t1 meant for series descriptions keeps a WHOLE study whose description says
  t1, and grep -i "mri brain" picking whole studies is the same rule. A file
  named is a ChRIS path, read here (- is the pipe; a wildcard matches paths);
  with several, each line or count is under its file's name as typed. -r walks
  each folder named (. when none is) for its files; links met on the way are
  not followed. -n numbers lines, -l names the files with a match, -o keeps
  only the matching parts, -h drops the names and -H keeps them for one file,
  --color colours the matches of the system grep (this one writes plain text),
  and -A, -B and -C show lines after, before and around each match, groups
  apart by --; a listing keeps whole rows, so these are refused for one. Text
  piped in is the system grep where the surface runs one, else filtered here
  with the same flags. With -e every word after the options is a file. A flag
  it does not take is refused; command grep runs the system grep.

OPTIONS
  [pattern]                 The pattern, unless -e gives it
  [files…]                  ChRIS files to read, in order (a wildcard matches paths; - is the pipe); the pipe when none is named
  -i, --ignore-case         Ignore case
  -v, --invert-match        Keep what does not match
  -w, --word-regexp         Whole words
  -E, --extended-regexp     Extended regular expressions
  -F, --fixed-strings       Fixed strings
  -c, --count               Count only
  -e, --regexp <pattern>    A pattern (repeatable: any of them matches)
  -n, --line-number         Each line's number (text and files)
  -l, --files-with-matches  Only the names of files with a match
  -o, --only-matching       Only the matching parts, one per line
  -h, --no-filename         No file-name prefix
  -H, --with-filename       The file-name prefix, even for one file
  --color[=<when>]          Colour the matches (always, never, auto): the system grep colours; the session's own grep writes plain text
  -r, --recursive           Walk each folder for files (. when none is named)
  -A, --after-context <N>   N lines after each match
  -B, --before-context <N>  N lines before each match
  -C, --context <N>         N lines around each match

EXAMPLES
  query PatientID:1234567,Modality:MR | grep -i t1 | grep -vi gadavist
  grep -i -e t1 -e mprage
  gather list | grep -i sag | gather remove
  cat notes.txt | grep -c todo
  grep -c error a.log b.log
  grep -rn TODO notes
  grep -C 2 error run.log
```

## Sharing {#section-sharing}

Who may see a folder or file, and links that open ARGUS where you are.

| Command | What it does |
| --- | --- |
| [`setfacl`](#setfacl) | Share a feed with a user, a group or everyone, or stop sharing it |
| [`getfacl`](#getfacl) | Show who can read a feed: users, groups, and whether it is public |
| [`chmod`](#chmod) | Make a feed public, or private again |
| [`setfattr`](#setfattr) | Hang a tag on a feed, or take it off |
| [`getfattr`](#getfattr) | Show the tags a feed wears |
| [`url`](#url) | Print a link (a web address) that opens ARGUS at a path, to send to a colleague |

### `setfacl` {#setfacl}

```text
USAGE
  setfacl [--modify <entry>] [--remove <entry>] <path…>

DESCRIPTION
  A feed's access list, as POSIX ACL entries. -m u:<user>:r shares it with a
  user, -m g:<group>:r with a group, -m o::r with everyone (a public feed) and
  -m o::- makes it private again. -x u:<user> or -x g:<group> withdraws that
  grant. A feed is named by id, by the feed_N a listing shows, by any path
  through /feeds/, or by /proc/jobs/feed_N. Given a feed and no entry, it asks
  which user to share it with.

OPTIONS
  <path…>               The feeds: an id, feed_N, any path through /feeds/, or /proc/jobs/feed_N
  -m, --modify <entry>  Add an entry: u:<user>:r, g:<group>:r, o::r (public) or o::- (private)
  -x, --remove <entry>  Withdraw a grant: u:<user> or g:<group>

EXAMPLES
  setfacl -m u:someone:r /home/me/feeds/feed_12
  setfacl -m g:grantlab:r feed_12 feed_13
  setfacl -m o::r feed_12                  # public
  setfacl -x u:someone feed_12
  setfacl feed_12                          # asks who to share it with
```

### `getfacl` {#getfacl}

```text
USAGE
  getfacl <path…>

DESCRIPTION
  Show who can read a feed, in the familiar block: a # file: line, the owner's
  user:: entry, one user: line per user and one group: line per group holding
  access, then other:: (r-- when the feed is public).

OPTIONS
  <path…>  The feeds: an id, feed_N, any path through /feeds/, or /proc/jobs/feed_N

EXAMPLES
  getfacl /home/me/feeds/feed_12
```

### `chmod` {#chmod}

```text
USAGE
  chmod <mode> <path…>

DESCRIPTION
  The other entry of a feed's access list spelled as a mode: o+r makes it
  public, o-r private, exactly as setfacl -m o::r and o::- do. No other mode
  is one a feed has.

OPTIONS
  <mode>   o+r makes the feeds public, o-r private: no other mode is one a feed has
  <path…>  The feeds: an id, feed_N, any path through /feeds/, or /proc/jobs/feed_N

EXAMPLES
  chmod o+r feed_12
  chmod o-r /proc/jobs/feed_12
```

### `setfattr` {#setfattr}

```text
USAGE
  setfattr [--name <name>] [--value <value>] [--remove <name>] <path…>

DESCRIPTION
  A feed's tags are the values of one extended attribute, tag (also user.tag):
  CUBE's freeform labels. -n tag -v <value> hangs one of your tags (a folder
  under /proc/tags: mkdir /proc/tags/<name> makes a tag, and naming one that
  does not exist is an error); -x tag -v <value> takes it off; -x tag alone
  takes every tag off, as setfattr removes the whole attribute. A feed is
  named by id, by feed_N, by any path through /feeds/, or by its projection
  /proc/jobs/feed_N. Silent on success.

OPTIONS
  <path…>              The feeds: an id, feed_N, any path through /feeds/, or /proc/jobs/feed_N
  -n, --name <name>    The attribute to set (only tag exists) (tag, user.tag)
  -v, --value <value>  The tag
  -x, --remove <name>  Remove the tag given by -v, or every tag without -v (tag, user.tag)

EXAMPLES
  setfattr -n tag -v urgent feed_12
  setfattr -n tag -v review feed_12 feed_13
  setfattr -x tag -v urgent /proc/jobs/feed_12
```

### `getfattr` {#getfattr}

```text
USAGE
  getfattr [-d] [--name <name>] <path…>

DESCRIPTION
  Show a feed's tags in getfattr's dump shape: a # file: line, then one
  tag="…" line per tag.

OPTIONS
  <path…>            The feeds: an id, feed_N, any path through /feeds/, or /proc/jobs/feed_N
  -n, --name <name>  The attribute to read (only tag exists) (tag, user.tag)
  -d, --dump         Dump every attribute (the default)

EXAMPLES
  getfattr feed_12
  getfattr -n tag /home/me/feeds/feed_12
```

### `url` {#url}

```text
USAGE
  url [path]

DESCRIPTION
  Print a web address that opens ARGUS at a path: a feed or a node lands in
  RUNS, anything else in FILES. The path is the session's resolved absolute
  path, so the link names the same place for anyone the feed is shared with.
  The door comes from CHELL_DOOR; without it the fragment alone is printed,
  with a word on what to put in front.

OPTIONS
  [path]  Where the link opens: a feed or a node lands in RUNS, anything else in FILES (default: where you stand)

EXAMPLES
  url                                   # Where you stand
  url /home/sandip.samal/feeds/feed_4389/pl-dicom_repack_639204
  url .                                 # Paste it to a colleague the feed is shared with
```

## Connection {#section-connection}

Who you are, which CUBE you are on, and where the session stands.

| Command | What it does |
| --- | --- |
| [`netstat`](#netstat) | What the session has asked of CUBE |
| [`connect`](#connect) | Connect to ChRIS server |
| [`logout`](#logout) | Disconnect from ChRIS server |
| [`context`](#context) | Display current ChRIS context information |
| [`whoami`](#whoami) | Print the currently authenticated ChRIS username |
| [`id`](#id) | Print the CUBE user as a Unix-style uid, gid and groups |
| [`whereami`](#whereami) | Print the current CUBE URL |

### `netstat` {#netstat}

```text
USAGE
  netstat [-r] [-n <count>]

DESCRIPTION
  What the session has asked of CUBE: requests since the session (or the last
  reset), by endpoint family with the time spent, and the last few timed

OPTIONS
  -r, --reset  Forget the count after showing it
  -n <count>   List that many recent requests (default 10)

EXAMPLES
  netstat              # the count, by family, the last 10
  netstat -n 30        # the last 30 requests, timed
  netstat -r; cd ~/feeds; netstat   # what one navigation costs
```

### `connect` {#connect}

```text
USAGE
  connect [--user <username>] [--password <password>] <url>

DESCRIPTION
  Logs the session in to the CUBE at a URL as a user, with that user's
  password; both --user and --password are needed.

OPTIONS
  <url>                  The CUBE's API URL (…/api/v1/)
  --user <username>      The ChRIS username
  --password <password>  The user's password

EXAMPLES
  connect --user alice --password <password> https://cube.chrisproject.org/api/v1/
  connect --user bob --password <password> http://localhost:8000/api/v1/
```

### `logout` {#logout}

```text
USAGE
  logout

DESCRIPTION
  Disconnects the session from the CUBE it is connected to and clears the
  session's authentication.

EXAMPLES
  logout
```

### `context` {#context}

```text
USAGE
  context

DESCRIPTION
  Shows the session's ChRIS context as a table: the user, the CUBE URL, the
  folder, feed and plugin, the PACS server, and whether physical mode is on.

EXAMPLES
  context
```

### `whoami` {#whoami}

```text
USAGE
  whoami

DESCRIPTION
  Print the currently authenticated ChRIS username; a session not connected
  says so.

EXAMPLES
  whoami
```

### `id` {#id}

```text
USAGE
  id

DESCRIPTION
  Print the current CUBE user as a Unix-style UID, projected primary GID, and
  complete list of CUBE group memberships.

EXAMPLES
  id
```

### `whereami` {#whereami}

```text
USAGE
  whereami

DESCRIPTION
  Print the URL of the CUBE this session talks to; a session not connected
  says so.

EXAMPLES
  whereami
```

## Monitoring {#section-monitoring}

Live jobs as a filesystem, and jumping to one by number.

| Command | What it does |
| --- | --- |
| [`proc`](#proc) | Job history inspector — navigate, query and monitor ChRIS pipeline execution via /proc/jobs |

### `proc` {#proc}

```text
USAGE
  proc [jobs [--reverse] [--table] [--csv] [--all] [--force] [--fields <f,f>] [--sort <field>] [--limit <n>] [--search <term>] [view] | stat [feed] | feeds [--fresh] [--new] [--force] [query] | seen <feeds…> | universe | layout <layout> [name] [places] | refresh [feed] | retry | find [--force] <query> | here | jump [--where] <target> | watch [feed] | unwatch <feed>]

DESCRIPTION
  /proc/jobs is a job history inspector for every computation visible to the
  current ChRIS identity. Each plugin instance is a discrete job with a
  parent, zero or more children, a status, parameters, and a log. Jobs are
  grouped into feeds (pipeline runs), and the parent-child relationships form
  a DAG: the execution tree of a full computation. /proc/jobs exposes this as
  a navigable filesystem. The daemon restores an identity-scoped local
  topology checkpoint, validates feed visibility with CUBE, and reconciles all
  plugin instances in the background. Restored queries remain usable while
  syncing; a cold cache still guards global queries until complete. CUBE
  remains authoritative.

OPTIONS
  SUBCOMMANDS:
    (none)    Rebuild the entire proc cache (as refresh)
    jobs      List all feeds with their counter fields (default 20), or inspect the field names
      [view]           list (the default), or inspect: every field name
      --fields <f,f>   Select columns
      --sort <field>   Sort by field
      --reverse        Reverse the sort
      --table          Tabular output
      --csv            CSV output
      --all            All feeds (no limit)
      --limit <n>      Feeds to show (default 20)
      --search <term>  Filter by title substring
      --force          Wait for warm-up, then answer from the complete index
    stat      Show the cache summary, or one feed's raw counters and topology state
      [feed]  The feed: feed_N or its id
    feeds     Find feeds by title, feed_N name or id; an id the roster lacks is asked of CUBE
      [query]  Title substring, feed_N or id; none lists the whole roster
      --fresh  Walk the whole feed index now
      --new    Feeds shared with you since your last visit, not yet opened (NEW)
      --force  Wait for warm-up, then answer from the complete index
    seen      Take the NEW mark off feeds you have looked at
      <feeds…>  feed_N or N, or all
    universe  Every feed the index holds as it landed: size, status, pipeline shape; honest while warming
    layout    Where a surface last laid the universe out under a layout; put keeps one (node ids to [x, y, z], as JSON)
      <layout>  The layout's name; or put, to keep one
      [name]    With put: the layout's name
      [places]  With put: node ids to [x, y, z], as JSON
    refresh   Rebuild the entire proc cache, or one feed's
      [feed]  The feed: feed_N or its id
    retry     Resume a failed topology sweep at its failed page
    find      Find a job: an instance id (available during warm-up), or a plugin name
      <query>  An instance id, or a plugin name substring
      --force  Wait for warm-up, then answer from the complete index
    here      Navigate from a CFS feed/output path to its matching job
    jump      Go to a feed or node by id or /proc name (feed_N, plugin_N); a number that is both is not guessed
      <target>  A feed id, node id, feed_N or plugin_N
      --where   Only answer where it is; the cwd stays
    watch     Keep a running feed live: sample it while it runs, push its DAG to every surface; none lists the watches
      [feed]  The feed: feed_N or its id
    unwatch   Release the watch on a feed
      <feed>  The feed: feed_N or its id

EXAMPLES
  proc jobs list
  proc jobs list --sort erroredJobs --reverse --table
  proc jobs list --fields id,title,erroredJobs,startedJobs --all
  proc jobs list --search failed
  proc jobs inspect
  proc stat
  proc stat 899
  proc feeds failed
  proc feeds --fresh
  proc feeds --new
  proc seen all
  proc universe
  proc refresh
  proc retry
  proc find 64306
  proc find pl-fshack
  proc here
  proc jump 639204
  proc jump feed_4389
  proc watch feed_2583
  proc unwatch 2583
```

## Imaging {#section-imaging}

DICOM tags and image viewing.

| Command | What it does |
| --- | --- |
| [`dcm`](#dcm) | DICOM as the kernel sees it: a folder as a series, a file or folder as tags |
| [`image`](#image) | Show a DICOM series or a volume — a browser draws it, a terminal reflects it |

### `dcm` {#dcm}

```text
USAGE
  dcm <series <folder> | tags [--all] [--filter <text>] <path>>

DESCRIPTION
  Read DICOM without leaving the session. `dcm series` answers what a folder
  is as a series: identity, modality, instance count, stack order, geometry,
  transfer syntax, bytes, and any annotations saved for its UID. `dcm tags`
  lists every element of a file, or what a folder's files share against what
  changes across them. Identifying tags are marked PHI and shown; a shared
  surface redacts them by that mark. A folder's tags are read from every file
  up to 512, then from an even sample; the listing says how many were read of
  how many there are.

OPTIONS
  SUBCOMMANDS:
    series  The folder as a series (one header read, order from file names)
      <folder>  The series folder
    tags    Every tag of a file; constant versus varying across a folder
      <path>           A DICOM file, or a folder of them
      --all            Show meta and private groups too
      --filter <text>  Only tags whose tag, name, value or decoding contains <text>

EXAMPLES
  dcm series .                                  # This folder as a series
  dcm series /SERVICES/PACS/PACSDCM/patient/study/00005-T1-abcdef0
  dcm tags 0001-1.2.840.113619.2.55.3.1.dcm      # One file, grouped by module
  dcm tags . --filter Position                   # Position tags across the folder
  dcm tags . --all                               # Meta and private groups included
```

### `image` {#image}

```text
USAGE
  image [--force] [path]

DESCRIPTION
  Open an image as the kernel sees it. `image <path>` resolves what the path
  is — a series folder, a `.dcm` file (its folder is the series), or a
  NIfTI/MGZ volume — and emits an image.view intent every attached surface
  renders in its own way: a graphical surface (ARGUS) opens a rendered pane; a
  text surface (a shared TTY) prints a reflection — the same facts `dcm
  series` shows, under an `image` line, with a small ASCII or truecolour
  thumbnail of the middle slice. So the same `image` line works from a browser
  and from a terminal sharing one CALYPSO session.

OPTIONS
  [path]   A series folder, a .dcm file (its folder is the series), or a NIfTI/MGZ volume
  --force  Ride through the volume-size guard a graphical surface would hold at

EXAMPLES
  image ~/uploads/sag-anon                      # A series folder
  image /SERVICES/PACS/PACSDCM/patient/study/00005-T1-abcdef0
  image scan.dcm                                # A single file; its folder is the series
  image brain.nii.gz --force                    # A volume, past the size guard
```

## PACS {#section-pacs}

Ask a PACS for a patient's studies and series, narrow the answer, and pull it into ChRIS.

| Command | What it does |
| --- | --- |
| [`pacs`](#pacs) | PACS subsystem — server context, query, and series retrieval |
| [`pacsservers`](#pacsservers) | List or inspect available PACS servers (context-aware) |
| [`pacsqueries`](#pacsqueries) | Create or list PACS queries (uses current pacsserver context unless overridden) |
| [`pacsretrieve`](#pacsretrieve) | Pull or inspect DICOM retrieves for PACS queries |
| [`query`](#query) | Create a PACS query, wait for results, and print the VFS path |
| [`pull`](#pull) | Pull PACS series into ChRIS storage; accepts VFS paths or query expressions (blocking) |

### `pacs` {#pacs}

```text
USAGE
  pacs [connect [server] | disconnect | list | query [--csv] [--force] [--table] [--series] [--anon] [--fresh] [--title <title>] [--pacsserver <id>] [--patients <list>] [--csv-to [<cfs-path>]] [expression…] | pull [--detach] [--nowait] [--retry <N>] [--new-feed <title>] <target…> | status <target>]

DESCRIPTION
  PACS subsystem — server context, query, and series retrieval. Bare, it names
  the active server. pacs query and pacs pull take the lines query and pull
  take; their pages say more.

OPTIONS
  SUBCOMMANDS:
    (none)      Show the active PACS server
    connect     List the registered PACS servers with the active one marked; given one, make it active
      [server]  The server, by identifier or by id
    disconnect  Clear the active PACS server
    list        List the registered PACS servers with the active one marked
    query       Create a PACS query and wait for its answer, as query does (help query)
      [expression…]          The question: Key:Value[,Key:Value…] (Key:a,b,c asks for each), or a JSON object
      --title <title>        Title for the query record (default: Query <timestamp>)
      --pacsserver <id>      Override the PACS server (default: the context's); a comma-separated list asks each
      --patients <list>      Ask after several patients: MRNs comma-separated, or @<cfs-file> (one per line)
      --csv                  Render the answer as CSV (a row per study, and one per patient with none)
      --csv-to [<cfs-path>]  Write that CSV into ChRIS storage; given no path, the destination is asked for
      --force                Overwrite the table at that path; without it, an existing file is kept
      --table                Show the answer's rows as an aligned table: the CSV's columns, for a screen
      --series               One row per series instead of per study; alone, it shows the series table
      --anon                 Make the answer screen-safe: stand-ins for patients, descriptions and reasons withheld (help query says what it covers)
      --fresh                Ask the PACS even if this question was answered before
    pull        Pull DICOM series into ChRIS storage, as pull does (help pull)
      <target…>           A /net/pacs/queries/… path (a query, a study or a series), or a Key:Value question asked first
      --detach            Fire the retrieves and return the handles at once: <seriesUID> <retrieveId> per line
      --nowait            The older spelling of --detach
      --retry <N>         Re-fire retrieves for [NO LONK] series up to N more times
      --new-feed <title>  Create one named feed from the complete retrieved selection
    status      Per series, what has landed in CUBE and what is missing, with in-CUBE paths
      <target>  A query id, a /net/pacs/queries/… path, or a Key:Value question

EXAMPLES
  pacs                              # Show active server
  pacs connect                      # List all servers
  pacs connect PACSDCM              # Set active server by identifier
  pacs connect 1                    # Set active server by numeric ID
  pacs disconnect                   # Clear active server
  pacs list                         # List all servers
  pacs query PatientID:1234         # Query PACS
  pacs pull /net/pacs/queries/42_AccessionNumber:12345678
  pacs status AccessionNumber:22119730   # What has landed in CUBE, what is missing
```

### `pacsservers` {#pacsservers}

```text
USAGE
  pacsservers <list [-r] [--table] [--csv] [--page <size>] [--fields <fields>] [--search <terms>] [--sort <field>] | fieldslist>

DESCRIPTION
  The PACS servers CUBE registers, as a resource listing: list them, or list
  the fields a server has.

OPTIONS
  SUBCOMMANDS:
    list        List the PACS servers CUBE registers
      -p, --page <size>      Page size (default 20)
      -f, --fields <fields>  Comma-separated fields to display
      -s, --search <terms>   Search by comma-separated key:value pairs
      --sort <field>         Sort by field (name, size, date, owner, …)
      -r, --reverse          Reverse the sort order
      --table                Tabular output, with headers
      --csv                  CSV output (over --table)
    fieldslist  List the fields a PACS server has

EXAMPLES
  pacsservers list         # List PACS servers
  pacsservers list --table # Table view
  pacsservers fieldslist   # Show fields
```

### `pacsqueries` {#pacsqueries}

```text
USAGE
  pacsqueries <list [-r] [--table] [--csv] [--page <size>] [--fields <fields>] [--search <terms>] [--sort <field>] [--pacsserver <id>] | fieldslist | create [--title <title>] [--description <description>] [--pacsserver <id>] <query> | decode [--raw] <queryId>>

DESCRIPTION
  The queries asked of a PACS, as a resource listing: list them (for the
  context's server unless --pacsserver names one), list their fields, create
  one, or decode one's answer.

OPTIONS
  SUBCOMMANDS:
    list        List the queries asked of the PACS server
      -p, --page <size>      Page size (default 20)
      -f, --fields <fields>  Comma-separated fields to display
      -s, --search <terms>   Search by comma-separated key:value pairs
      --sort <field>         Sort by field (name, size, date, owner, …)
      -r, --reverse          Reverse the sort order
      --table                Tabular output, with headers
      --csv                  CSV output (over --table)
      --pacsserver <id>      The PACS server, by id or identifier (default: the context's)
    fieldslist  List the fields a PACS query has
    create      Create a PACS query against the current or given server
      <query>                      The question: JSON, or comma-separated Key:Value pairs
      --title <title>              Title for the query
      --description <description>  A description for the query
      --pacsserver <id>            The PACS server, by id or identifier (default: the context's)
    decode      Decode the result payload of a PACS query
      <queryId>  The query's id
      --raw      Print the raw decoded JSON

EXAMPLES
  pacsqueries list                          # List for current pacsserver
  pacsqueries list --pacsserver PACSDCM     # Override server
  pacsqueries create "PatientID:1234" --title "PID 1234"
  pacsqueries decode <id>                   # Decode a query result
```

### `pacsretrieve` {#pacsretrieve}

```text
USAGE
  pacsretrieve <pull <queryId> | report <queryId> | cancel <retrieveId>>

DESCRIPTION
  A PACS query's retrieves: pull its DICOM data into ChRIS, report how far a
  retrieve has come, or cancel one.

OPTIONS
  SUBCOMMANDS:
    pull    Retrieve a query's DICOM data into ChRIS
      <queryId>  The query's id
    report  Show the status of a query's retrieve
      <queryId>  The query's id
    cancel  Cancel (delete) a retrieve
      <retrieveId>  The retrieve's id

EXAMPLES
  pacsretrieve pull <queryId>       # Pull data for a query
  pacsretrieve report <queryId>     # Show retrieve status
  pacsretrieve cancel <retrieveId> # Cancel a retrieve
```

### `query` {#query}

```text
USAGE
  query [--csv] [--force] [--table] [--series] [--anon] [--fresh] [--title <title>] [--pacsserver <id>] [--patients <list>] [--csv-to [<cfs-path>]] [expression…]

DESCRIPTION
  Create a PACS query, wait for its answer, show it, and print the VFS path a
  pull or a cd takes. A question already answered is replayed from the index,
  its age said; --fresh asks again. A PACS matches one patient at a time, so
  several MRNs (PatientID:1,2,3 or --patients) is several queries, one table.
  Some PACS ignore keys: PACSDCM answers SeriesDescription and
  StudyDescription as if they were not asked (query says so); narrow the
  answer with grep. The keys each server ignores are in
  ~/.config/mise/pacs.json, as {"ignoredKeys": {"PACSDCM":
  ["SeriesDescription", "StudyDescription"]}}. --anon makes what the query
  itself prints or hands a surface screen-safe: names, record and accession
  numbers are stand-ins, dates fall to the month, descriptions, reasons and
  the progress line say no patient, and anything it does not recognise is
  withheld. It does not mask the line you typed, nor what you carry onward
  from it (history, variables, the next command). Paths stay real, because a
  surface acts on them: vfsPath, the @STD/@SER handle targets,
  studies[].series[].folderPath and the --csv-to destination.

OPTIONS
  [expression…]          The question: Key:Value[,Key:Value…] (Key:a,b,c asks for each), or a JSON object
  --title <title>        Title for the query record (default: Query <timestamp>)
  --pacsserver <id>      Override the PACS server (default: the context's); a comma-separated list asks each
  --patients <list>      Ask after several patients: MRNs comma-separated, or @<cfs-file> (one per line)
  --csv                  Render the answer as CSV (a row per study, and one per patient with none)
  --csv-to [<cfs-path>]  Write that CSV into ChRIS storage; given no path, the destination is asked for
  --force                Overwrite the table at that path; without it, an existing file is kept
  --table                Show the answer's rows as an aligned table: the CSV's columns, for a screen
  --series               One row per series instead of per study; alone, it shows the series table
  --anon                 Make the answer screen-safe: stand-ins for patients, descriptions and reasons withheld (help query says what it covers)
  --fresh                Ask the PACS even if this question was answered before

EXAMPLES
  query PatientID:1234
  query PatientID:1234 --fresh           # ignore the stored answer
  query AccessionNumber:12345678 --title "Hip DDH workup"
  query PatientID:1234,StudyDate:20240101
  query PatientID:1234567,Modality:MR | grep -i t1 | grep -vi gadavist

  # A PACS matches one patient at a time, so several MRNs is several queries
  query PatientID:1234,4532,6654         # three questions, one table
  query --patients @~/cohorts/ddh.txt    # a cohort from a file in ChRIS
  query StudyDate:20240101 --patients 1234,4532   # narrowed, per patient
  query PatientID:1234 --pacsserver PACSDCM,ORTHANC   # ask both, one listing

  # A cohort audit, as a table a spreadsheet reads
  query --patients @~/cohorts/ddh.txt --csv > audit.csv    # a local terminal
  query --patients @~/cohorts/ddh.txt --csv-to ~/audits/ddh.csv   # any surface
  query PatientID:1234 --csv-to ~/audit.csv --table --series

  # Use output path directly with pull
  pull $(query PatientID:1234 | grep "VFS path" | awk '{print $3}')
```

### `pull` {#pull}

```text
USAGE
  pull [--detach] [--nowait] [--retry <N>] [--new-feed <title>] <target…>

DESCRIPTION
  Pull PACS series into ChRIS storage, blocking, with LONK progress per
  series: every series under a /net/pacs/queries/… path (a query, a study or a
  series), or under the answer to a Key:Value question, which is asked first.
  A series already in CUBE is skipped. --detach fires the retrieves and
  returns their handles at once; --new-feed makes one feed of the complete
  retrieved selection.

OPTIONS
  <target…>           A /net/pacs/queries/… path (a query, a study or a series), or a Key:Value question asked first
  --detach            Fire the retrieves and return the handles at once: <seriesUID> <retrieveId> per line
  --nowait            The older spelling of --detach
  --retry <N>         Re-fire retrieves for [NO LONK] series up to N more times
  --new-feed <title>  Create one named feed from the complete retrieved selection

EXAMPLES
  # Pull all series in a query (blocking)
  pull /net/pacs/queries/42_AccessionNumber:12345678

  # Pull a single study
  pull /net/pacs/queries/42_AccessionNumber:12345678/Study_1.2.3_US-Hips_DDH

  # Pull a specific series
  pull /net/pacs/queries/42_AccessionNumber:12345678/Study_1.2.3_US-Hips_DDH/Series_1.2.3.4_XR

  # Pull multiple paths in one blocking call
  pull /net/pacs/queries/42_AccessionNumber:12345678 /net/pacs/queries/43_PatientID:P001

  # Pull directly from a query expression (creates query, waits, then pulls)
  pull PatientID:1234
  pull AccessionNumber:12345678
  pull AccessionNumber:12345678 --new-feed "Brain MRI"

  # Detached: take the handles and carry on
  pull --detach /net/pacs/queries/42_AccessionNumber:12345678
  # Output: <seriesUID> <retrieveId>  (one per series, in tree-walk order)
```

## Workflows {#section-workflows}

Gather a cohort, anchor ChRIS paths in a berth, record what you do as a manifest, and replay it.

| Command | What it does |
| --- | --- |
| [`record`](#record) | Write what this session does down as a manifest |
| [`play`](#play) | Run a manifest: the lines an operator could have typed |
| [`expect`](#expect) | State a claim about the session, and refuse when it does not hold |
| [`gather`](#gather) | Hold the set of things this session is working on |
| [`berth`](#berth) | The ChRIS paths downloaded into this session's berth, and the work returned: anchor, list, close, drop, clear |

### `record` {#record}

```text
USAGE
  record [start <manifest> | stop | status]

DESCRIPTION
  Write what this session does down as a manifest. A recording captures typed
  lines and the lines a surface mints from a press alike. It never invents
  expectations: adding `expect` lines is the author's act, and the one that
  turns a recording into a test. Identifiers a PACS line wears on its face
  (PatientID, AccessionNumber, PatientName) are offered as parameters, so the
  file is shareable rather than personal.

OPTIONS
  SUBCOMMANDS:
    (none)  Whether anything is recording, and how much (as status)
    start   Begin capturing the lines this session runs
      <manifest>  The manifest to write when the recording stops
    stop    Write the manifest and say what it holds
    status  Whether anything is recording, and how much

EXAMPLES
  record start ~/flows/sag-cohort.mise
  # … do the work, by hand or by pressing …
  record stop
  play ~/flows/sag-cohort.mise --param MRN=1234567
```

### `play` {#play}

```text
USAGE
  play [--dry-run] [--status] [--step] [--param <NAME=value>] [--pace <duration>] [--text <script>] <manifest>

DESCRIPTION
  Plays a manifest (a script is one): its lines run in order in a scope of
  their own, each shown as it runs, and the first refused line stops it,
  non-zero. When it ends, however it ends, the session is back in the
  directory the play began in, so a manifest that cds into a feed does not
  leave every surface there. The manifest is read from the session's
  filesystem first and from the engine's disk second. --status runs nothing:
  each line is expanded as a dry run expands it and its verb says, from what
  the backend keeps and never from the cloud, where it stands (not yet, with
  what is missing; ready; done; changed, with what changed), one row per line
  and a count at the end; a verb that keeps nothing reads as a dash. A
  manifest holds a comment (# …), @name (what this workflow is), @description
  (one line about it), @param NAME (a parameter it needs) or @param LABEL =
  draft (one with a default; @param HOST = gives an empty one, for
  ${HOST:+--host ${HOST}}), @answers C (the variable X=$(play f) holds), and
  any kernel line, C=$(…) naming what a line made. The variables a line may
  use (${C.field}, ${cwd} …) are in help variables. See docs/manifest.adoc.

OPTIONS
  <manifest>            The manifest: read from the session's filesystem first, the engine's disk second
  --param <NAME=value>  Supply a parameter the manifest declares (repeatable)
  --pace <duration>     Wait between lines, for watching a play at a surface
  --dry-run             Expand the lines and show them without running any
  --status              Run nothing: say where each line stands, from what the backend keeps
  --text <script>       With --status: the script's text, read in place of the file's
  --step                Refused: a keypress needs a terminal; at a surface, play with --pace

EXAMPLES
  play ~/flows/battery.mise
  play ~/flows/battery.mise --dry-run
  play ~/flows/battery.mise --pace 2s
  play ~/flows/battery.mise --param MRN=1234567 --param LABEL=draft
```

### `expect` {#expect}

```text
USAGE
  expect [--deep] [--within <duration>] [--matching <glob>] [subject] [claim…]

DESCRIPTION
  A claim the session checks: it holds, or the line fails, non-zero, saying
  what it wanted and what it got. The core answers path (path <p> exists:
  whether a path is there; path <p> count [--matching <glob>]: how many things
  a folder holds); the session's backend adds the subjects of its own world,
  and expect with no words names every subject this session has, with their
  properties. The comparisons are eq, ne, gt, gte, lt, lte, contains,
  notContains and matches.

OPTIONS
  [subject]            What the claim is about: path, and the subjects the backend adds
  [claim…]             [<target>] <property> [<predicate> <value>]
  --within <duration>  Keep asking until the claim holds or the time is up (30s, 20m, 2h)
  --matching <glob>    Narrow a count to names matching a shell pattern
  --deep               Count beneath the folder too

EXAMPLES
  expect path ~/results exists
  expect path ~/results count --matching "*.nii*" --deep gt 0
```

### `gather` {#gather}

```text
USAGE
  gather [list | add [paths…] | remove [members…] | rm [members…] | clear | name [name…] | feed [--title <title>] | process [--detach] [--title <title>] <executable> [arguments…]]

DESCRIPTION
  Hold the set of things this session is working on: the cohort. add and
  remove take paths, handles (@SER3, @SER1-4), ${listing}, or a listing piped
  in with no operands: query … | gather add. With none of these they refuse
  rather than guess. process runs off the cohort's own feed when it has one,
  refuses while a series is unpulled, and answers as the bare run would:
  R=$(gather process …). <executable> is the /bin name or the pipeline's own
  name: gather process "FreeSurfer 8.2.0 mri_convert". A plugin that starts
  jobs of its own (pl-dymap) finishes once they are submitted; watch them in
  the feed.

OPTIONS
  SUBCOMMANDS:
    (none)   Show the cohort (as list)
    list     Show the cohort
    add      Take series, directories or files into it
      [paths…]  Paths, handles (@SER3, @SER1-4) or ${listing}; with none, a listing piped in
    remove   Drop members, by path or by listed index
      [members…]  Paths, handles or listed indices (2, #2); with none, a listing piped in
    rm       As remove
      [members…]  Paths, handles or listed indices (2, #2); with none, a listing piped in
    clear    Empty it, name and feed included
    name     Read the cohort's name, or give it one
      [name…]  The new name; its words are joined
    feed     The cohort's feed, made now if it has none: series still at the PACS are pulled first, then one feed is rooted on every member
      --title <title>  The feed's title, when one is made (the cohort's name otherwise)
    process  Run a plugin or pipeline ONCE over the whole cohort, off one feed whose root holds every member
      <executable>     The plugin's /bin name or the pipeline's own name
      [arguments…]     After --: the run's own arguments
      --title <title>  The feed's title, when one is made (the cohort's name otherwise)
      --detach         Return at once rather than wait for the run

EXAMPLES
  gather
  gather add /net/pacs/queries/qid:3125/Study_1.2.3/Series_4.5.6
  gather add ~/uploads/brain
  gather add @SER3 @SER7
  query PatientID:1234567,Modality:MR | gather add
  gather remove 2
  gather name "sag cohort"
  gather feed
  R=$(gather process pl-dcm2niix-v1.0.2 --title "sag nifti")
  gather process pl-x -- --threshold 0.5
```

### `berth` {#berth}

```text
USAGE
  berth [anchor [-y] [--refresh] [--jobs <N>] <path> [name] | close [-f] [--newfeed] [--infeed <anchor>] [--name <feed>] [--title <text>] | drop <name> | clear]

DESCRIPTION
  Anchor ChRIS paths in this session's berth: download each into the anchors
  folder, list them, return the outgoing folder to ChRIS as one node, drop
  one, or clear them all. Under your own ~/feeds an anchor has a node, the
  plugin instance its path runs through, which must be finishedSuccessfully;
  anywhere else (uploads, PACS, /PUBLIC, /SHARED) it has none. Anchors of two
  nodes, or of a node and of none, want --infeed or --newfeed to close, never
  both. A close removes nothing. An anchor's files move 8 at a time (-j N, or
  the session variable TRANSFER_JOBS, 1 to 32); a file that fails is tried
  once more, and an anchor with a file that still fails is named and not made.
  help anchors says more. On a host, not in a berth, berth says so and refuses
  the subcommands.

OPTIONS
  SUBCOMMANDS:
    (none)  List the anchors: name, ChRIS path, node or none, files, size, when anchored; and when the berth last closed
    anchor  Download a ChRIS path you can read into <anchors>/<name>/, named by its last part unless a name is given
      <path>          The ChRIS path: a file or folder you can read
      [name]          The anchor's name; the path's last part when none is given
      --refresh       Download an anchor that stands again
      -y, --yes       Answer yes to the question above 10 GB
      -j, --jobs <N>  Move N files at once, 1 to 32 (1 is one at a time); without it $TRANSFER_JOBS, else 8
    close   Upload the outgoing folder, with berth.json, to ~/berth/<uuid>/ and make it one node (pl-dsdircopy): a child of the node every anchor is under, or a new feed when none is
      --infeed <anchor>  A child of that anchor's node
      --newfeed          A new feed over every anchor
      --name <feed>      The new feed's name
      --title <text>     The node's title (berth work)
      -f, --force        Answer yes when your processes still run
    drop    Remove one anchor; ChRIS still holds it
      <name>  The anchor
    clear   Remove every anchor and empty the outgoing folder; asks first when it holds files not yet closed

EXAMPLES
  berth
  berth anchor ~/feeds/feed_5/pl-dircopy_7/pl-fshack_41/data/sub-01
  berth anchor ~/uploads/weights
  berth anchor /PUBLIC/atlas/weights atlas-weights
  berth anchor ~/uploads/weights --refresh
  berth anchor -j 16 ~/uploads/study
  berth close
  berth close --title "sub-01 segmentation"
  berth close --infeed sub-01
  berth close --newfeed --name "unet weights"
  berth drop sub-01
  berth clear
```

## Resources {#section-resources}

ChRIS resources one at a time or as lists: feeds, plugins, pipelines, jobs, tags, groups, compute, store.

| Command | What it does |
| --- | --- |
| [`plugin`](#plugin), [`plugins`](#plugin) | The plugins registered in CUBE: list them, search them, read one whole, register them |
| [`feed`](#feed), [`feeds`](#feed) | CUBE's feeds: list and search them; create one, note and comment on it, draw its DAG, remove it |
| [`files`](#files) | CUBE's file records: list them, search them, name their fields |
| [`links`](#links) | CUBE's link records: list them, search them, name their fields |
| [`dirs`](#dirs) | CUBE's folder records: list them, search them, name their fields |
| [`pipeline`](#pipeline), [`pipelines`](#pipeline) | The registered ChRIS pipelines (DAG workflows): list them, read them, draw them, run them |
| [`parametersofplugin`](#parametersofplugin) | The parameters a plugin takes, as a manual page |
| [`store`](#store) | The peer store: browse and search its plugins, install one, say or set which store it is |
| [`compute`](#compute), [`computes`](#compute) | The compute resources registered with CUBE, where jobs run |
| [`tag`](#tag), [`tags`](#tag) | CUBE's tags: list them, search them, name their fields |
| [`group`](#group), [`groups`](#group) | CUBE's groups: list them, search them, list and change their members |
| [`pluginmeta`](#pluginmeta), [`pluginmetas`](#pluginmeta), [`meta`](#pluginmeta), [`metas`](#pluginmeta) | CUBE's plugin metas, each a plugin across its versions: list them, search them, name their fields |
| [`plugininstance`](#plugininstance), [`plugininstances`](#plugininstance), [`instance`](#plugininstance), [`instances`](#plugininstance), [`job`](#plugininstance), [`jobs`](#plugininstance) | CUBE's plugin instances, the jobs: list them, search them, name their fields |
| [`workflow`](#workflow), [`workflows`](#workflow) | CUBE's workflows, a pipeline's runs: list them, search them, name their fields |
| [`whatif`](#whatif) | Print what a plugin or Pipeline line would do, and run nothing |

### `plugin`, `plugins` {#plugin}

```text
USAGE
  plugin <list [--all] [--reverse] [--table] [--csv] [--limit <n>] [--offset <n>] [--page <n>] [--fields <field,…>] [--search <field:value>] [--sort <field>] | search [--all] [--reverse] [--table] [--csv] [--limit <n>] [--offset <n>] [--page <n>] [--fields <field,…>] [--search <field:value>] [--sort <field>] [term] | inspect | info <plugin> [version] | add [--json <file>] [--compute <resources>] [--store <url>] [--adminUser <username>] [--adminPassword <password>] [--publicRepo <url>] [input] | sync [--plan] [--yes] [--ref <ref>] [--compute <resources>] [source] | validate [--offline] [--ref <ref>] [source] | index [--reset] [source] | run [--<option> <value>] [words…]>

DESCRIPTION
  Plugins are CUBE's computational units. List them a page at a time or every
  page, filter them by a searchable (pl-dircopy, name:dcm2niix, id:42,
  id:77++id:33), name their fields, or read one version whole: its facts and
  every parameter, the manual cat /bin/<entry> prints. add registers one
  plugin by name or image (the peer store first, then the image), by a plugin
  URL in another CUBE, or from a descriptor file; sync fills this CUBE from a
  plugin index (owner/repo[@ref] on GitHub, a CUBE path, or host:<path>),
  showing the plan and asking first, never deleting or changing a plugin
  already there; validate checks descriptors without a CUBE (rules: 1 schema,
  2 CUBE upload rules, 3 file name is the name, 4 no case clash, 5 images
  resolve); index shows or sets the index sync reads. Anyone may see a plan;
  registering needs an administrator (sudo). A plugin RUNS by its name, as a
  line of its own, where the session stands: pl-dcm2niix-v1.0.2 … (help
  <plugin> for its options). plugin and plugins are one command.

OPTIONS
  SUBCOMMANDS:
    list      List the plugins, 20 to a page
      --all                   Fetch every page
      --limit <n>             Page size (default 20)
      --offset <n>            Start this many rows in
      --page <n>              Page size, when --limit is not given
      --fields <field,…>      The columns to show, comma-separated (inspect names them)
      --search <field:value>  Filter by field:value, comma-separated (inspect names the fields)
      --sort <field>          Sort by a field
      --reverse               Reverse the sort
      --table                 Tabular output
      --csv                   CSV output
    search    List the plugins a filter matches (list --search <term>)
      [term]                  The filter: a name, field:value, id:42, or id:77++id:33
      --all                   Fetch every page
      --limit <n>             Page size (default 20)
      --offset <n>            Start this many rows in
      --page <n>              Page size, when --limit is not given
      --fields <field,…>      The columns to show, comma-separated (inspect names them)
      --search <field:value>  Filter by field:value, comma-separated (inspect names the fields)
      --sort <field>          Sort by a field
      --reverse               Reverse the sort
      --table                 Tabular output
      --csv                   CSV output
    inspect   Name the fields a plugin has
    info      Show one plugin version whole: its facts and every parameter
      <plugin>   The version as /bin names it, <name>-v<version>; or the name, with the version after
      [version]  The version, when the plugin is given by name
    add       Register a plugin: by name or image (the peer store, then the image), a plugin URL in another CUBE, or a descriptor file
      [input]                     A plugin name, a Docker image, or a plugin URL in another CUBE
      --json <file>               Register one descriptor file: a host path, or cube:<path> for one in CUBE
      --compute <resources>       The compute resources to register it on, comma-separated (default: all)
      --store <url>               The peer store to look in (default: cube.chrisproject.org)
      --adminUser <username>      An administrator to act as (sudo asks instead)
      --adminPassword <password>  That administrator's password (sudo asks instead)
      --publicRepo <url>          The plugin's public repository
    sync      Fill this CUBE from a plugin index: show the plan, ask, register what is missing
      [source]               owner/repo[@ref] on GitHub, a CUBE path (cube:<path>: a directory of .json, or a .tar.gz), or host:<path>
      --ref <ref>            Pin the index at a tag or commit
      --plan                 Show the plan and stop
      --yes                  Apply the plan without asking
      --compute <resources>  Register on these compute resources (default: all of them)
    validate  Check descriptors without a CUBE
      [source]     A descriptor file or directory (a host path), owner/repo[@ref], or cube:<path>
      --ref <ref>  Pin the index at a tag or commit
      --offline    Skip rule 5, the registry lookups; the report says it was not checked
    index     Show or set the index sync reads
      [source]  owner/repo[@ref] to read from now on
      --reset   Restore FNNDSC/chris-plugins@main
    run       Retired: a plugin runs by its name, as a line of its own
      [words…]            Anything; nothing runs
      --<option> <value>  Any option the old line took; nothing runs

EXAMPLES
  plugins list
  plugins list --search name:dircopy --fields name,version,dock_image
  plugin search pl-dircopy
  plugin search id:42
  plugin info pl-dircopy-v1.0.0
  plugin info pl-dircopy 1.0.0
  plugins inspect
  sudo plugin add pl-dircopy
  sudo plugin add fnndsc/pl-dircopy:2.1.1 --compute host
  sudo plugin add --json ./pl-dircopy.json
  plugin sync --plan
  sudo plugin sync FNNDSC/chris-plugins --ref 8c9a1f6
  plugin validate ./plugins --offline
  plugin index
  A=$(pl-dcm2niix-v1.0.2)               # run a plugin where you stand, and name the run
```

### `feed`, `feeds` {#feed}

```text
USAGE
  feed [[--all] [--reverse] [--table] [--csv] [--limit <n>] [--offset <n>] [--page <n>] [--fields <field,…>] [--search <field:value>] [--sort <field>] [--user <username>] | list [--all] [--reverse] [--table] [--csv] [--limit <n>] [--offset <n>] [--page <n>] [--fields <field,…>] [--search <field:value>] [--sort <field>] [--user <username>] | search [--all] [--reverse] [--table] [--csv] [--limit <n>] [--offset <n>] [--page <n>] [--fields <field,…>] [--search <field:value>] [--sort <field>] [--user <username>] <term> | inspect [id] | create [--dirs <path,…>] [--params <params>] [paths…] | note [--title <text>] [--content <text>] [edit] <feed> | comments <feed> | comment [--title <text>] [--content <text>] <op> <feed> [comment] | rm [-f] [feed…] | tree [--flat] [--focus <id>] [--max-nodes <n>] [feed…] | diagram [--flat] [--signalflow] [--focus <id>] [--max-nodes <n>] [feed…] | share [words…]]

DESCRIPTION
  A feed is a data analysis in ChRIS: a DAG of linked plugin instances, also a
  folder at /home/<user>/feeds/feed_N. List the feeds a page at a time or
  every page, filtered by a search and in the columns asked for; inspect <id>
  shows the fields and values of one feed, and inspect alone names the fields
  a feed has. create starts a feed from data folders; note and comment read
  and write the words on one; tree and diagram draw its DAG; rm removes it and
  everything in it, asking first. A feed is named by its id, its feed_N, an
  exact title or a unique search; inside a feed_N path, leave it out to mean
  that feed. Sharing a feed is setfacl's and chmod's. feed and feeds are one
  command.

OPTIONS
  SUBCOMMANDS:
    (none)    List the feeds, as list does
      --all                   Fetch every page
      --limit <n>             Page size (default 20)
      --offset <n>            Start this many rows in
      --page <n>              Page size, when --limit is not given
      --fields <field,…>      The columns to show, comma-separated (inspect names them)
      --search <field:value>  Filter by field:value, comma-separated (inspect names the fields)
      --sort <field>          Sort by a field
      --reverse               Reverse the sort
      --table                 Tabular output
      --csv                   CSV output
      --user <username>       Only this user's feeds (an administrator)
    list      List the feeds, 20 to a page
      --all                   Fetch every page
      --limit <n>             Page size (default 20)
      --offset <n>            Start this many rows in
      --page <n>              Page size, when --limit is not given
      --fields <field,…>      The columns to show, comma-separated (inspect names them)
      --search <field:value>  Filter by field:value, comma-separated (inspect names the fields)
      --sort <field>          Sort by a field
      --reverse               Reverse the sort
      --table                 Tabular output
      --csv                   CSV output
      --user <username>       Only this user's feeds (an administrator)
    search    List the feeds a filter matches (list --search <term>)
      <term>                  The filter, field:value, or part of a name
      --all                   Fetch every page
      --limit <n>             Page size (default 20)
      --offset <n>            Start this many rows in
      --page <n>              Page size, when --limit is not given
      --fields <field,…>      The columns to show, comma-separated (inspect names them)
      --search <field:value>  Filter by field:value, comma-separated (inspect names the fields)
      --sort <field>          Sort by a field
      --reverse               Reverse the sort
      --table                 Tabular output
      --csv                   CSV output
      --user <username>       Only this user's feeds (an administrator)
    inspect   One feed, every field with its value; with no id, the fields a feed has
      [id]  The record's id: its fields and values; none names the fields
    create    Create a feed from data folders in ChRIS
      [paths…]           The data folders the feed starts from
      --dirs <path,…>    The data folders, comma-separated
      --params <params>  The feed's fields, as name:value pairs
    note      Show a feed's note; with --title or --content, change it; with edit, open it in the editor (edit /proc/jobs/feed_N/note)
      [edit]            Open the note in the editor
      <feed>            The feed's id
      --title <text>    The title
      --content <text>  The text
    comments  List the comments on a feed
      <feed>  The feed's id
    comment   Add a comment to a feed, or edit or delete one
      <op>              What to do
      <feed>            The feed's id
      [comment]         The comment's id, to edit or delete it
      --title <text>    The title
      --content <text>  The text
    rm        Remove a feed and everything in it; asks first
      [feed…]      An id, feed_N, an exact title or a unique search; none for the feed you are in
      -f, --force  Remove without asking
    tree      Draw the feed's plugin-instance DAG
      [feed…]          An id, feed_N, an exact title or a unique search; none for the feed you are in
      --focus <id>     Scope the tree to one node's subtree
      --max-nodes <n>  Draw at most this many nodes (0 draws them all)
      --flat           Draw every node, not collapsing siblings of one shape
    diagram   Draw the DAG as tree does, carrying it as a model; with --signalflow, write it as SignalFlow YAML
      [feed…]          An id, feed_N, an exact title or a unique search; none for the feed you are in
      --focus <id>     Scope the tree to one node's subtree
      --max-nodes <n>  Draw at most this many nodes (0 draws them all)
      --flat           Draw every node, not collapsing siblings of one shape
      --signalflow     Write the DAG as SignalFlow YAML (feed diagram --signalflow 42 | signalflow -)
    share     Retired: setfacl and chmod share a feed
      [words…]  Anything; it says which verb to use

EXAMPLES
  feeds list
  feeds list --all --user radstar
  feeds search experiment
  feed inspect 1669
  feed create /home/user/uploads/MRI-data
  feed tree 1669
  feed diagram                       # the feed you are in
  feed diagram --signalflow 42 | signalflow -
  feed note 42 --title "QC passed" --content "No artefacts found"
  feed note edit 42
  feed comment add 42 --title "Issue" --content "Slice 14 looks odd"
  feed comment delete 42 7
  feed rm feed_42
```

### `files` {#files}

```text
USAGE
  files <list [--all] [--reverse] [--table] [--csv] [--limit <n>] [--offset <n>] [--page <n>] [--fields <field,…>] [--search <field:value>] [--sort <field>] [path] | search [--all] [--reverse] [--table] [--csv] [--limit <n>] [--offset <n>] [--page <n>] [--fields <field,…>] [--search <field:value>] [--sort <field>] <term> | inspect | fieldslist>

DESCRIPTION
  List CUBE's file records as rows, under a ChRIS path when one is given, a
  page at a time or every page, filtered by a field:value search and in the
  columns asked for; inspect names the fields a record has. These are the
  records themselves; ls lists a folder's contents.

OPTIONS
  SUBCOMMANDS:
    list        List the records, 20 to a page, under a path when one is given
      [path]                  The ChRIS path the records are under
      --all                   Fetch every page
      --limit <n>             Page size (default 20)
      --offset <n>            Start this many rows in
      --page <n>              Page size, when --limit is not given
      --fields <field,…>      The columns to show, comma-separated (inspect names them)
      --search <field:value>  Filter by field:value, comma-separated (inspect names the fields)
      --sort <field>          Sort by a field
      --reverse               Reverse the sort
      --table                 Tabular output
      --csv                   CSV output
    search      List the records a filter matches (list --search <term>)
      <term>                  The filter, field:value (inspect names the fields)
      --all                   Fetch every page
      --limit <n>             Page size (default 20)
      --offset <n>            Start this many rows in
      --page <n>              Page size, when --limit is not given
      --fields <field,…>      The columns to show, comma-separated (inspect names them)
      --search <field:value>  Filter by field:value, comma-separated (inspect names the fields)
      --sort <field>          Sort by a field
      --reverse               Reverse the sort
      --table                 Tabular output
      --csv                   CSV output
    inspect     Name the fields a record has
    fieldslist  The same as inspect

EXAMPLES
  files list
  files list ~/uploads --fields fname,fsize
  files search fname:dicom
  files inspect
```

### `links` {#links}

```text
USAGE
  links <list [--all] [--reverse] [--table] [--csv] [--limit <n>] [--offset <n>] [--page <n>] [--fields <field,…>] [--search <field:value>] [--sort <field>] [path] | search [--all] [--reverse] [--table] [--csv] [--limit <n>] [--offset <n>] [--page <n>] [--fields <field,…>] [--search <field:value>] [--sort <field>] <term> | inspect | fieldslist>

DESCRIPTION
  List CUBE's link records as rows, under a ChRIS path when one is given, a
  page at a time or every page, filtered by a field:value search and in the
  columns asked for; inspect names the fields a record has. These are the
  records themselves; ls lists a folder's contents.

OPTIONS
  SUBCOMMANDS:
    list        List the records, 20 to a page, under a path when one is given
      [path]                  The ChRIS path the records are under
      --all                   Fetch every page
      --limit <n>             Page size (default 20)
      --offset <n>            Start this many rows in
      --page <n>              Page size, when --limit is not given
      --fields <field,…>      The columns to show, comma-separated (inspect names them)
      --search <field:value>  Filter by field:value, comma-separated (inspect names the fields)
      --sort <field>          Sort by a field
      --reverse               Reverse the sort
      --table                 Tabular output
      --csv                   CSV output
    search      List the records a filter matches (list --search <term>)
      <term>                  The filter, field:value (inspect names the fields)
      --all                   Fetch every page
      --limit <n>             Page size (default 20)
      --offset <n>            Start this many rows in
      --page <n>              Page size, when --limit is not given
      --fields <field,…>      The columns to show, comma-separated (inspect names them)
      --search <field:value>  Filter by field:value, comma-separated (inspect names the fields)
      --sort <field>          Sort by a field
      --reverse               Reverse the sort
      --table                 Tabular output
      --csv                   CSV output
    inspect     Name the fields a record has
    fieldslist  The same as inspect

EXAMPLES
  links list
  links list ~/uploads --fields fname,fsize
  links search fname:dicom
  links inspect
```

### `dirs` {#dirs}

```text
USAGE
  dirs <list [--all] [--reverse] [--table] [--csv] [--limit <n>] [--offset <n>] [--page <n>] [--fields <field,…>] [--search <field:value>] [--sort <field>] [path] | search [--all] [--reverse] [--table] [--csv] [--limit <n>] [--offset <n>] [--page <n>] [--fields <field,…>] [--search <field:value>] [--sort <field>] <term> | inspect | fieldslist>

DESCRIPTION
  List CUBE's folder records as rows, under a ChRIS path when one is given, a
  page at a time or every page, filtered by a field:value search and in the
  columns asked for; inspect names the fields a record has. These are the
  records themselves; ls lists a folder's contents.

OPTIONS
  SUBCOMMANDS:
    list        List the records, 20 to a page, under a path when one is given
      [path]                  The ChRIS path the records are under
      --all                   Fetch every page
      --limit <n>             Page size (default 20)
      --offset <n>            Start this many rows in
      --page <n>              Page size, when --limit is not given
      --fields <field,…>      The columns to show, comma-separated (inspect names them)
      --search <field:value>  Filter by field:value, comma-separated (inspect names the fields)
      --sort <field>          Sort by a field
      --reverse               Reverse the sort
      --table                 Tabular output
      --csv                   CSV output
    search      List the records a filter matches (list --search <term>)
      <term>                  The filter, field:value (inspect names the fields)
      --all                   Fetch every page
      --limit <n>             Page size (default 20)
      --offset <n>            Start this many rows in
      --page <n>              Page size, when --limit is not given
      --fields <field,…>      The columns to show, comma-separated (inspect names them)
      --search <field:value>  Filter by field:value, comma-separated (inspect names the fields)
      --sort <field>          Sort by a field
      --reverse               Reverse the sort
      --table                 Tabular output
      --csv                   CSV output
    inspect     Name the fields a record has
    fieldslist  The same as inspect

EXAMPLES
  dirs list
  dirs list ~/uploads --fields fname,fsize
  dirs search fname:dicom
  dirs inspect
```

### `pipeline`, `pipelines` {#pipeline}

```text
USAGE
  pipeline [list [search] | search [term] | inspect | info <pipeline> | manifest <pipeline…> | run [--detach] [--verbose] [--compute <resource>] [--previous <instance>] [--paramFile <file>] [--<node>.<field> <value>] <pipeline> | source <pipeline> | diagram [--withargs] [--signalflow] <pipeline…>]

DESCRIPTION
  List the pipelines registered in CUBE, show one's nodes and topology, its
  YAML source and its complete registered invocation, draw it as a tree or as
  SignalFlow YAML, and run it from the feed node you are in, waiting for every
  node to settle unless --detach. A run takes --compute, --previous, a
  --paramFile of sparse YAML overrides, and --<node>.<field> <value> to
  override one parameter or execution control of one node, the node named by
  its title or @<piping id>. A pipeline also stands in /bin under its own name
  and runs as a line of its own, on operands as a plugin does (help
  <pipeline>). pipeline and pipelines are one command.

OPTIONS
  SUBCOMMANDS:
    (none)    Name the subcommands, and the feed node a run here starts from
    list      List the registered pipelines
      [search]  Only those whose name holds this
    search    List the pipelines whose name holds a word (list <word>)
      [term]  The word
    inspect   Name the fields a pipeline has
    info      Show a pipeline's nodes, plugins and topology
      <pipeline>  The pipeline: its name, its id, or its /bin name
    manifest  Emit the complete registered invocation YAML
      <pipeline…>  The pipeline: its name (in several words, joined), its id, or its /bin name
    run       Run a pipeline from the feed node you are in, and wait for it
      <pipeline>                The pipeline: its name, its id, or its /bin name
      --compute <resource>      Run every node on this compute resource
      --previous <instance>     Start from this instance (default: the feed node you are in)
      --paramFile <file>        Apply one sparse YAML invocation overlay, a CFS file
      --detach                  Return the instance ids at once, without waiting
      --verbose                 Echo every parameter of every piping before the run
      --<node>.<field> <value>  Override one parameter or execution control of one node (@<piping id> names a node whose title is ambiguous)
    source    Show the pipeline YAML source
      <pipeline>  The pipeline: its name, its id, or its /bin name
    diagram   Draw the pipeline as a shallow tree
      <pipeline…>   The pipeline: its name (in several words, joined), its id, or its /bin name
      --withargs    Each node's stored non-null arguments inline
      --signalflow  Emit SignalFlow YAML instead of the tree

EXAMPLES
  pipeline list
  pipeline list PHI
  pipeline info PHI_detection
  pipeline manifest PHI_detection
  pipeline run PHI_detection
  pipeline run PHI_detection --compute gpu
  pipeline run PHI_detection --segmentation.threshold 0.5
  pipeline run PHI_detection --paramFile ~/params/run.yaml
  pipeline source PHI_detection
  pipeline diagram PHI_detection
  pipeline diagram --withargs PHI_detection
  pipeline diagram --signalflow PHI_detection | signalflow -
  PHI_detection --diagram                # the pipeline as a /bin line of its own
```

### `parametersofplugin` {#parametersofplugin}

```text
USAGE
  parametersofplugin [--plugin-id <id>] <list [--limit <n>] [--offset <n>] [--fields <field,…>] [--search <field:value>] | fieldslist>

DESCRIPTION
  List a plugin's parameters as a manual page: each flag, its type, its
  default and its help. --plugin-id names the plugin by its id; without it,
  the plugin of the current context is read. fieldslist names the fields a
  parameter has. A plugin's /bin entry answers the same: pl-dircopy-v2.1.1
  --parameters.

OPTIONS
  SUBCOMMANDS:
    list        The plugin's parameters, as a manual page
      --limit <n>             At most this many (default 20)
      --offset <n>            Start this many in
      --fields <field,…>      The fields to show, comma-separated (fieldslist names them)
      --search <field:value>  Filter by field:value, comma-separated
    fieldslist  Name the fields a parameter has

  --plugin-id <id>  The plugin's id; without it, the plugin of the current context

EXAMPLES
  parametersofplugin list --plugin-id 42
  parametersofplugin fieldslist
  pl-dircopy-v2.1.1 --parameters
```

### `store` {#store}

```text
USAGE
  store [--store <url>] <list [-l] | search [-l] <query> | install [--compute <names>] <plugin> | inspect | set <url> | reset>

DESCRIPTION
  The peer store is another ChRIS, by default cube.chrisproject.org, whose
  plugins this CUBE can install; it is not a resource of this CUBE, so the
  resource listing options do not apply. list and search browse it; install
  registers one of its plugins here, on the compute resources --compute names,
  and needs an administrator (sudo store install …); inspect names the store,
  set and reset change it.

OPTIONS
  SUBCOMMANDS:
    list     Browse every plugin in the peer store
      -l  One plugin per line, with its details
    search   Search the peer store's plugins by name
      <query>  Part of a plugin name
      -l       One plugin per line, with its details
    install  Install a plugin from the peer store into this CUBE (an administrator: sudo store install …)
      <plugin>           The plugin: its name, name-vVersion, or its image
      --compute <names>  The compute resources it runs on, comma-separated
    inspect  Name the peer store, and whether it is the default
    set      Set the peer store (kept in ~/.config/chell/settings.json)
      <url>  The store's API URL
    reset    Set the peer store back to the default (https://cube.chrisproject.org/api/v1/)

  --store <url>  Ask this peer store instead of the one set (store inspect names it)

EXAMPLES
  store list
  store search dicom
  store install pl-dcm2niix
  store install pl-dcm2niix-v1.2.3
  store install fnndsc/pl-dcm2niix:1.2.3
  store install pl-dcm2niix --compute moc
  store inspect
  store set https://my-cube.org/api/v1/
  store reset
```

### `compute`, `computes` {#compute}

```text
USAGE
  compute [[--table] [--csv] | list [--table] [--csv] | search [--table] [--csv] <term> | inspect [id]]

DESCRIPTION
  List the compute resources registered with CUBE, every one in a single read,
  as a table or CSV when asked; search keeps those a field:value, or part of a
  name, matches; inspect <id> shows the fields and values of one compute
  resource, and inspect alone names the fields a compute resource has. compute
  and computes are one command. A plugin or pipeline run takes one with
  --compute <name>.

OPTIONS
  SUBCOMMANDS:
    (none)   List every compute resource, as list does
      --table  Tabular output
      --csv    CSV output
    list     List every compute resource
      --table  Tabular output
      --csv    CSV output
    search   List the compute resources a term matches: field:value, or part of a name
      <term>   The filter, field:value, or part of a name
      --table  Tabular output
      --csv    CSV output
    inspect  One compute resource, every field with its value; with no id, the fields a compute resource has
      [id]  The record's id: its fields and values; none names the fields

EXAMPLES
  compute list
  compute list --table
  compute search moc
  compute list --csv
  compute inspect
  compute inspect 1
```

### `tag`, `tags` {#tag}

```text
USAGE
  tag [[--all] [--reverse] [--table] [--csv] [--limit <n>] [--offset <n>] [--page <n>] [--fields <field,…>] [--search <field:value>] [--sort <field>] | list [--all] [--reverse] [--table] [--csv] [--limit <n>] [--offset <n>] [--page <n>] [--fields <field,…>] [--search <field:value>] [--sort <field>] | search [--all] [--reverse] [--table] [--csv] [--limit <n>] [--offset <n>] [--page <n>] [--fields <field,…>] [--search <field:value>] [--sort <field>] <term> | inspect [id]]

DESCRIPTION
  List the tags in CUBE, a page at a time or every page, filtered by a
  field:value search and in the columns asked for; inspect <id> shows the
  fields and values of one tag, and inspect alone names the fields a tag has.
  tag and tags are one command. A feed wears a tag through setfattr -n tag -v
  <name>.

OPTIONS
  SUBCOMMANDS:
    (none)   List the tags, as list does
      --all                   Fetch every page
      --limit <n>             Page size (default 20)
      --offset <n>            Start this many rows in
      --page <n>              Page size, when --limit is not given
      --fields <field,…>      The columns to show, comma-separated (inspect names them)
      --search <field:value>  Filter by field:value, comma-separated (inspect names the fields)
      --sort <field>          Sort by a field
      --reverse               Reverse the sort
      --table                 Tabular output
      --csv                   CSV output
    list     List the tags, 20 to a page
      --all                   Fetch every page
      --limit <n>             Page size (default 20)
      --offset <n>            Start this many rows in
      --page <n>              Page size, when --limit is not given
      --fields <field,…>      The columns to show, comma-separated (inspect names them)
      --search <field:value>  Filter by field:value, comma-separated (inspect names the fields)
      --sort <field>          Sort by a field
      --reverse               Reverse the sort
      --table                 Tabular output
      --csv                   CSV output
    search   List the tags a filter matches (list --search <term>)
      <term>                  The filter, field:value (inspect names the fields)
      --all                   Fetch every page
      --limit <n>             Page size (default 20)
      --offset <n>            Start this many rows in
      --page <n>              Page size, when --limit is not given
      --fields <field,…>      The columns to show, comma-separated (inspect names them)
      --search <field:value>  Filter by field:value, comma-separated (inspect names the fields)
      --sort <field>          Sort by a field
      --reverse               Reverse the sort
      --table                 Tabular output
      --csv                   CSV output
    inspect  One tag, every field with its value; with no id, the fields a tag has
      [id]  The record's id: its fields and values; none names the fields

EXAMPLES
  tags list
  tags list --all --sort name
  tags search name:brain
  tags inspect
  tag inspect 3
```

### `group`, `groups` {#group}

```text
USAGE
  group [[--all] [--reverse] [--table] [--csv] [--limit <n>] [--offset <n>] [--page <n>] [--fields <field,…>] [--search <field:value>] [--sort <field>] | list [--all] [--reverse] [--table] [--csv] [--limit <n>] [--offset <n>] [--page <n>] [--fields <field,…>] [--search <field:value>] [--sort <field>] | search [--all] [--reverse] [--table] [--csv] [--limit <n>] [--offset <n>] [--page <n>] [--fields <field,…>] [--search <field:value>] [--sort <field>] <term> | inspect [group] | members <group> | adduser <group> <users…> | removeuser <group> <users…>]

DESCRIPTION
  List the groups in CUBE, a page at a time or every page, filtered by a
  search (field:value, or part of a name) and in the columns asked for;
  inspect names one group's id, or the fields a group has. members lists a
  group's users; adduser and removeuser change them, each user in turn, and
  need an administrator (sudo group adduser …). Where CUBE takes its groups
  from a directory (Authentik, LDAP), a membership added here is undone at the
  user's next login. group and groups are one command.

OPTIONS
  SUBCOMMANDS:
    (none)      List the groups, as list does
      --all                   Fetch every page
      --limit <n>             Page size (default 20)
      --offset <n>            Start this many rows in
      --page <n>              Page size, when --limit is not given
      --fields <field,…>      The columns to show, comma-separated (inspect names them)
      --search <field:value>  Filter by field:value, comma-separated (inspect names the fields)
      --sort <field>          Sort by a field
      --reverse               Reverse the sort
      --table                 Tabular output
      --csv                   CSV output
    list        List the groups, 20 to a page
      --all                   Fetch every page
      --limit <n>             Page size (default 20)
      --offset <n>            Start this many rows in
      --page <n>              Page size, when --limit is not given
      --fields <field,…>      The columns to show, comma-separated (inspect names them)
      --search <field:value>  Filter by field:value, comma-separated (inspect names the fields)
      --sort <field>          Sort by a field
      --reverse               Reverse the sort
      --table                 Tabular output
      --csv                   CSV output
    search      List the groups a filter matches: field:value, or a name fragment (list --search <term>)
      <term>                  The filter, field:value, or part of a name
      --all                   Fetch every page
      --limit <n>             Page size (default 20)
      --offset <n>            Start this many rows in
      --page <n>              Page size, when --limit is not given
      --fields <field,…>      The columns to show, comma-separated (inspect names them)
      --search <field:value>  Filter by field:value, comma-separated (inspect names the fields)
      --sort <field>          Sort by a field
      --reverse               Reverse the sort
      --table                 Tabular output
      --csv                   CSV output
    inspect     One group's name and id, or, with none named, the fields a group has
      [group]  The group's name or id
    members     List the users in a group
      <group>  The group's name or id
    adduser     Add users to a group (an administrator: sudo group adduser …)
      <group>   The group's name or id
      <users…>  The usernames
    removeuser  Remove users from a group (an administrator: sudo group removeuser …)
      <group>   The group's name or id
      <users…>  The usernames

EXAMPLES
  groups list
  groups search pacs
  group inspect pacs_users
  group members pacs_users
  sudo group adduser pacs_users peter.hong joe.schmo
  sudo group removeuser pacs_users joe.schmo
```

### `pluginmeta`, `pluginmetas`, `meta`, `metas` {#pluginmeta}

```text
USAGE
  pluginmeta [[--all] [--reverse] [--table] [--csv] [--limit <n>] [--offset <n>] [--page <n>] [--fields <field,…>] [--search <field:value>] [--sort <field>] | list [--all] [--reverse] [--table] [--csv] [--limit <n>] [--offset <n>] [--page <n>] [--fields <field,…>] [--search <field:value>] [--sort <field>] | search [--all] [--reverse] [--table] [--csv] [--limit <n>] [--offset <n>] [--page <n>] [--fields <field,…>] [--search <field:value>] [--sort <field>] <term> | inspect [id]]

DESCRIPTION
  List the plugin metas in CUBE, a page at a time or every page, filtered by a
  field:value search and in the columns asked for; inspect <id> shows the
  fields and values of one plugin meta, and inspect alone names the fields a
  plugin meta has. A plugin meta is a tool across its versions (pl-dircopy); a
  plugin is one version of it. pluginmeta, pluginmetas, meta and metas are one
  command.

OPTIONS
  SUBCOMMANDS:
    (none)   List the plugin metas, as list does
      --all                   Fetch every page
      --limit <n>             Page size (default 20)
      --offset <n>            Start this many rows in
      --page <n>              Page size, when --limit is not given
      --fields <field,…>      The columns to show, comma-separated (inspect names them)
      --search <field:value>  Filter by field:value, comma-separated (inspect names the fields)
      --sort <field>          Sort by a field
      --reverse               Reverse the sort
      --table                 Tabular output
      --csv                   CSV output
    list     List the plugin metas, 20 to a page
      --all                   Fetch every page
      --limit <n>             Page size (default 20)
      --offset <n>            Start this many rows in
      --page <n>              Page size, when --limit is not given
      --fields <field,…>      The columns to show, comma-separated (inspect names them)
      --search <field:value>  Filter by field:value, comma-separated (inspect names the fields)
      --sort <field>          Sort by a field
      --reverse               Reverse the sort
      --table                 Tabular output
      --csv                   CSV output
    search   List the plugin metas a filter matches (list --search <term>)
      <term>                  The filter, field:value (inspect names the fields)
      --all                   Fetch every page
      --limit <n>             Page size (default 20)
      --offset <n>            Start this many rows in
      --page <n>              Page size, when --limit is not given
      --fields <field,…>      The columns to show, comma-separated (inspect names them)
      --search <field:value>  Filter by field:value, comma-separated (inspect names the fields)
      --sort <field>          Sort by a field
      --reverse               Reverse the sort
      --table                 Tabular output
      --csv                   CSV output
    inspect  One plugin meta, every field with its value; with no id, the fields a plugin meta has
      [id]  The record's id: its fields and values; none names the fields

EXAMPLES
  pluginmetas list
  pluginmetas search name:dircopy
  metas list --fields name,category
  meta inspect
  meta inspect 12
```

### `plugininstance`, `plugininstances`, `instance`, `instances`, `job`, `jobs` {#plugininstance}

```text
USAGE
  plugininstance [[--all] [--reverse] [--table] [--csv] [--limit <n>] [--offset <n>] [--page <n>] [--fields <field,…>] [--search <field:value>] [--sort <field>] | list [--all] [--reverse] [--table] [--csv] [--limit <n>] [--offset <n>] [--page <n>] [--fields <field,…>] [--search <field:value>] [--sort <field>] | search [--all] [--reverse] [--table] [--csv] [--limit <n>] [--offset <n>] [--page <n>] [--fields <field,…>] [--search <field:value>] [--sort <field>] <term> | inspect [id] | cancel [id] | delete [id] | rm [id] | output [id] | parameters [id] | params [id] | log [id]]

DESCRIPTION
  List the plugin instances in CUBE, the jobs, a page at a time or every page,
  filtered by a field:value search and in the columns asked for; inspect <id>
  shows the fields and values of one job, and inspect alone names the fields a
  job has. A job is worked in /proc/jobs: proc find <id> names its path, rm
  <path> cancels it while it runs and removes it once done, cat <path>/params
  and cat <path>/log read it, and <path>/data is its output; the verbs that
  would do these here say so. plugininstance, plugininstances, instance,
  instances, job and jobs are one command.

OPTIONS
  SUBCOMMANDS:
    (none)      List the plugin instances, as list does
      --all                   Fetch every page
      --limit <n>             Page size (default 20)
      --offset <n>            Start this many rows in
      --page <n>              Page size, when --limit is not given
      --fields <field,…>      The columns to show, comma-separated (inspect names them)
      --search <field:value>  Filter by field:value, comma-separated (inspect names the fields)
      --sort <field>          Sort by a field
      --reverse               Reverse the sort
      --table                 Tabular output
      --csv                   CSV output
    list        List the plugin instances, 20 to a page
      --all                   Fetch every page
      --limit <n>             Page size (default 20)
      --offset <n>            Start this many rows in
      --page <n>              Page size, when --limit is not given
      --fields <field,…>      The columns to show, comma-separated (inspect names them)
      --search <field:value>  Filter by field:value, comma-separated (inspect names the fields)
      --sort <field>          Sort by a field
      --reverse               Reverse the sort
      --table                 Tabular output
      --csv                   CSV output
    search      List the plugin instances a filter matches (list --search <term>)
      <term>                  The filter, field:value (inspect names the fields)
      --all                   Fetch every page
      --limit <n>             Page size (default 20)
      --offset <n>            Start this many rows in
      --page <n>              Page size, when --limit is not given
      --fields <field,…>      The columns to show, comma-separated (inspect names them)
      --search <field:value>  Filter by field:value, comma-separated (inspect names the fields)
      --sort <field>          Sort by a field
      --reverse               Reverse the sort
      --table                 Tabular output
      --csv                   CSV output
    inspect     One plugin instance, every field with its value; with no id, the fields a plugin instance has
      [id]  The record's id: its fields and values; none names the fields
    cancel      Says how: rm <path> in /proc/jobs cancels a running job
      [id]  The job's id
    delete      Says how: rm <path> in /proc/jobs removes a finished job
      [id]  The job's id
    rm          Says how: rm <path> in /proc/jobs removes a finished job
      [id]  The job's id
    output      Says how: <path>/data in /proc/jobs is its output folder
      [id]  The job's id
    parameters  Says how: cat <path>/params in /proc/jobs lists its parameters
      [id]  The job's id
    params      Says how: cat <path>/params in /proc/jobs lists its parameters
      [id]  The job's id
    log         Says how: cat <path>/log in /proc/jobs is its log
      [id]  The job's id

EXAMPLES
  jobs list
  jobs list --all
  jobs search status:started
  jobs list --search feed_id:5536
  jobs inspect
  jobs inspect 42
  proc find 42
```

### `workflow`, `workflows` {#workflow}

```text
USAGE
  workflow [[--all] [--reverse] [--table] [--csv] [--limit <n>] [--offset <n>] [--page <n>] [--fields <field,…>] [--search <field:value>] [--sort <field>] | list [--all] [--reverse] [--table] [--csv] [--limit <n>] [--offset <n>] [--page <n>] [--fields <field,…>] [--search <field:value>] [--sort <field>] | search [--all] [--reverse] [--table] [--csv] [--limit <n>] [--offset <n>] [--page <n>] [--fields <field,…>] [--search <field:value>] [--sort <field>] <term> | inspect [id]]

DESCRIPTION
  List the workflows in CUBE, each one run of a pipeline, a page at a time or
  every page, filtered by a field:value search and in the columns asked for;
  inspect <id> shows the fields and values of one workflow, and inspect alone
  names the fields a workflow has. workflow and workflows are one command.
  pipeline run starts one.

OPTIONS
  SUBCOMMANDS:
    (none)   List the workflows, as list does
      --all                   Fetch every page
      --limit <n>             Page size (default 20)
      --offset <n>            Start this many rows in
      --page <n>              Page size, when --limit is not given
      --fields <field,…>      The columns to show, comma-separated (inspect names them)
      --search <field:value>  Filter by field:value, comma-separated (inspect names the fields)
      --sort <field>          Sort by a field
      --reverse               Reverse the sort
      --table                 Tabular output
      --csv                   CSV output
    list     List the workflows, 20 to a page
      --all                   Fetch every page
      --limit <n>             Page size (default 20)
      --offset <n>            Start this many rows in
      --page <n>              Page size, when --limit is not given
      --fields <field,…>      The columns to show, comma-separated (inspect names them)
      --search <field:value>  Filter by field:value, comma-separated (inspect names the fields)
      --sort <field>          Sort by a field
      --reverse               Reverse the sort
      --table                 Tabular output
      --csv                   CSV output
    search   List the workflows a filter matches (list --search <term>)
      <term>                  The filter, field:value (inspect names the fields)
      --all                   Fetch every page
      --limit <n>             Page size (default 20)
      --offset <n>            Start this many rows in
      --page <n>              Page size, when --limit is not given
      --fields <field,…>      The columns to show, comma-separated (inspect names them)
      --search <field:value>  Filter by field:value, comma-separated (inspect names the fields)
      --sort <field>          Sort by a field
      --reverse               Reverse the sort
      --table                 Tabular output
      --csv                   CSV output
    inspect  One workflow, every field with its value; with no id, the fields a workflow has
      [id]  The record's id: its fields and values; none names the fields

EXAMPLES
  workflows list
  workflows list --all
  workflows search pipeline_name:PHI_detection
  workflows inspect
  workflow inspect 7
```

### `whatif` {#whatif}

```text
USAGE
  whatif <plugin or Pipeline> [operands] [options]

DESCRIPTION
  Resolve the line as a run would and print it: the version picked, the
  operands as read, the stage, the node it would attach to or the feed it
  would root, and every parameter with defaults marked. Nothing is staged, no
  feed is made, no job starts. When the real line would refuse, whatif prints
  the same refusal and exits non-zero: the line is parsed against the plugin's
  or Pipeline's own declaration, made from CUBE's parameters. A prefix, as
  time and env are: every flag after a /bin name belongs to the plugin, and
  several directory operands print one resolution per run.

EXAMPLES
  whatif pl-freesurfer ~/uploads/t1.nii as sub-01
  whatif pl-dcm2niix ~/feeds/feed_12/pl-dircopy_40/data
```

## Typing a line {#section-shell}

What the shell does to a line: pipes, redirection, index handles (@SER3), variables (A=$(cmd), ${A.field}), run operands, listing-aware grep, command.

| Command | What it does |
| --- | --- |
| [`pipes`](#pipes) | cmd \| cmd: text between programs, a numbered listing between builtins; also ; && \|\| |
| [`redirection`](#redirection) | > and >>: write or append a command's output to a file on this machine |
| [`handles`](#handles) | @SER3 @STD1-4 @FIL2,5,7: name rows of the last numbered listing |
| [`variables`](#variables) | A=$(cmd), ${A.field}, set: naming what a command answered |
| [`operands`](#operands) | pl-x &lt;dir> \| &lt;file> as &lt;subject>: the input operand of a plugin or Pipeline run, the stage, whatif |
| [`anchors`](#anchors) | berth anchor &lt;path> [name] and berth close: ChRIS paths downloaded into a berth, and the work returned as one node |
| [`grep`](#grep) | filter text, or a numbered listing keeping its handles |
| [`command`](#command) | run the system program, not the builtin |

### `pipes` {#pipes}

```text
A pipe hands one command's output to the next: cat notes.txt | wc -l.

Between two builtins a numbered listing travels beside the text, so the
next builtin receives rows, not words:
  query PatientID:1234567 | grep -i t1 | gather add
A program that is not a builtin (awk, sed, a system grep) receives the
text alone. The last listing a pipe produces becomes the held listing:
@SER3 and ${listing} name its rows afterwards.

The filters a pipe ends in are builtins, run in the session on every
surface: wc, head, tail, sort, uniq, cut, grep.
  find /proc/jobs -plugin pl-dylld | wc -l
A program that is not one runs where the surface runs programs: a chell
on your machine, or a daemon started with --host-control pipes.

Several commands on one line, as in sh: a ; b runs both; a && b runs b
only when a succeeded; a || b runs b only when a failed. Inside quotes
each is text.
  cd ~/uploads && ls
  ls ~/uploads/scans || mkdir ~/uploads/scans

help Shell for the other topics.
```

### `redirection` {#redirection}

```text
cmd > file writes the output to a file; cmd >> file appends to it.

The file is on the machine chell runs on, not in ChRIS: to put text in
ChRIS use touch --withContents or upload.
  query PatientID:1234567 --table > answer.txt

help Shell for the other topics.
```

### `handles` {#handles}

```text
A listing that numbers its rows (query, query --table, gather list,
ls -l) prints a handle beside each: @PAT1, @STD3, @SER12, @DIR4, @FIL2.
Typed in a later line, a handle stands for its row:
  gather add @SER3        one row
  gather add @SER1-4      a range
  gather add @SER2,5,7    a list

The listing's footer says what is numbered now:
  numbered: @PAT1, @STD1-9, @SER1-235
The next listing replaces it, so @SER3 always means the last listing's
row. grep keeps the handles rows already wore (@SER41 stays @SER41).

help Shell for the other topics.
```

### `variables` {#variables}

```text
A variable names what a command answered, so a later line can say which
thing it means instead of copying an id out of a readout.

  A=$(command)      holds what the command answered: its model, or the
                    text it printed when it has none. It still prints.
  NAME=word         holds one word; quote a value with spaces
  ${A}              its rows (a listing's paths, text's lines, a
                    pipeline's nodes); one record refuses, naming its fields
  ${A.field}        a field of its model, as the model names it; a field
                    that is a list reaches through it, one operand each
  ${A} | grep x     heading a pipe, hands on its model as the command
                    that made it would: ${T1} | grep -i sag | gather add
  ${A:-word}        A when it is set and not empty, else word
  ${A:+word}        word when A is set and not empty, else nothing: bare,
                    no operand at all; ${H:+--host ${H}} gives an option
                    only when H is given. A plain ${A} with nothing there
                    refuses its line, as rm -rf ${DIR}/ must
  set   set A       list the variables; show one whole
  unset A           remove one

A command that fails fails the line and leaves the name as it was. A
capture is a snapshot; the built-ins below are read live. Variables live
for the session. A play gets its own: its @param values, read-only, and
nothing of the caller's; @answers NAME makes X=$(play f) hold NAME.

Built-in, read-only
  ${cwd}           where the session is standing
  ${listing}       the held listing's rows as it stands (its series, files or folders)
  ${gather}        every gathered member, as operands (where it was gathered FROM); read live
  ${gather.series.folderPath}  the same members, where they LANDED in CUBE
  ${gather.name}  ${gather.feed.id}  any field of the cohort, as `gather` answers it

Index handles
  @SER3  @STD1-4  @FIL2,5,7  name rows of the held listing: the last
  numbered listing (query, query --table, gather list, ls -l). Its footer
  says what is numbered now: numbered: @PAT1, @STD1-9, @SER1-235.

Example: A=$(pl-dcm2niix-v1.0.2)   then   cd ${A.outputPath}
```

### `operands` {#operands}

```text
A plugin or Pipeline in /bin takes its input as operands, first on the
line; the plugin's own flags come after. A flag before an operand is
written with =.
  pl-freesurfer ~/uploads/subjects --threads 2
  pl-freesurfer --threads=2 ~/uploads/subjects

No operand: the working directory is the input.

A directory: that tree is the input.
  Inside the feeds tree the run attaches at the node the path names
  (~/feeds/feed_N/pl-x_ID/data) and its results join that feed.
  Outside it, pl-dircopy roots a new feed of the directory, titled by
  its name, and the run goes on from that root.
  Several directories are several runs, one each; every operand is
  checked before any run starts.
    Mriconvert ~/uploads/sub-01 ~/uploads/sub-02

Files: one subject per file, named by the file name up to its first
extension, two for a compressed file (t1.nii.gz is t1, scan.v2.gz is
scan). as <name> makes the files since the last as one subject.
  pl-freesurfer t1.nii t2.nii as sub-01
  The files are copied to a stage, ~/.mise/stage/<id>/<subject>/, which
  pl-dircopy roots a new feed with. The stage stays, as the record.

Wildcards expand in any part of a path, sorted:
  Mriconvert ~/feeds/feed_*/pl-dircopy_*/data

What refuses, before anything is made:
  a path that is not there, or a pattern matching nothing
  a directory beside files
  files from two feed nodes, or from a node and outside the feeds tree
  two subjects of one name (name one with as)
  a directory in a feed but not at a node
  a word with = and no / reads as an assignment; a file named
  sub=01.nii is written ./sub=01.nii

To an fs plugin (pl-dircopy) every operand is its dir, untranslated.

Before a run is dispatched chell prints the resolved call: the node it
attaches to (or the feed it roots) and the parameters, defaults marked;
for a Pipeline one line per piping, every parameter under --verbose.

whatif <line> prints that resolution in full and stops: nothing staged,
no feed, no job. A prefix, as time, nice and env are, since every flag
after a /bin name is the plugin's.
  whatif pl-freesurfer ~/uploads/t1.nii as sub-01

help Shell for the other topics.
```

### `anchors` {#anchors}

```text
A berth works on its anchors: ChRIS paths downloaded into the berth's
anchors folder, one folder each, through the CUBE API with your token.
Any path you can read anchors: a node, a folder or file inside its
output, an upload, a PACS series, /PUBLIC, /SHARED. Several stand at once.
  berth anchor ~/feeds/feed_5/pl-dircopy_7/pl-fshack_41/data/sub-01
  berth anchor ~/uploads/weights

The name is the path's last part; two paths that end alike need one:
  berth anchor /PUBLIC/atlas/weights atlas-weights

The node is read from the path alone. Under your own ~/feeds it is the
plugin instance the path runs through: a path inside a node anchors
that part only, and a path naming the node anchors its data. Anywhere
else (uploads, PACS, /PUBLIC, /SHARED, another person's home) there is
none, whatever feed the data sits in.

What refuses, before anything is downloaded:
  a node that is not finishedSuccessfully, with its status
  a path in your feeds but at no node (…/feeds/feed_N)
  a name another path holds, or an anchor that stands (--refresh)
  a size larger than the anchors folder has free: anchor a folder
  inside it

The files, the bytes and the free space are said first; above 10 GB
the anchor asks, and --yes answers. The files move 8 at a time; -j N
(1 to 32) or the variable TRANSFER_JOBS says how many. A file that
fails is tried once more; one that fails again is named, and nothing
is anchored. The files are downloaded without
write permission, which stops an accident, not an intent, and the
berth keeps a list of them, names and sizes, for its close.

berth close returns the outgoing folder as one node. It writes
berth.json there (you, every anchor and what it downloaded, the berth,
the git commit you work in, the image, the time, where the node goes),
uploads the folder to ~/berth/<uuid>/, and runs pl-dsdircopy over it,
titled berth work unless --title says otherwise. Where it goes follows
from the anchors:
  every anchor under one node   a child of that node
  no anchor under a node        a new feed: pl-dircopy over every
                                anchored path, the work its child
  no anchor at all              a new feed: pl-dircopy over the work
  two nodes, or node and none   refused: --infeed <anchor> makes it
                                a child of that anchor's node,
                                --newfeed a new feed over every anchor
--name names a new feed. When your processes still run in the berth
the close lists them, with what they hold open in the outgoing folder,
and asks; --force answers. An anchor with no node whose files changed
in ChRIS since it was anchored is said and recorded, not refused. A
node that cannot be made leaves the upload in ~/berth/<uuid>/ and says
uploaded, not attached. A close removes nothing; a second close is a
second node.

berth lists the anchors; berth drop <name> removes one, berth clear
removes all of them and empties the outgoing folder, asking first when
it holds files not yet closed. ChRIS still holds whatever is removed.

help Shell for the other topics.
```

### `command` {#command}

```text
USAGE
  command <name> [args...]

DESCRIPTION
  Run the system program of a name, skipping the chell builtin of the same
  name. The whole line goes to the host shell as command <name> <args>,
  reading whatever was piped in: query … | command grep -i t1 is plain text
  grep. command -v <name> answers as the host shell does.

EXAMPLES
  query PatientID:1234567 | command grep -i t1
  command -v grep
```

## Admin {#section-admin}

Administrative acts that need elevated rights.

| Command | What it does |
| --- | --- |
| [`user`](#user), [`users`](#user) | Manage CUBE-local accounts; federated identities remain externally managed |
| [`sudo`](#sudo) | Run one ChRIS command with a temporary administrator identity |

### `user`, `users` {#user}

```text
USAGE
  user <add <username> | inspect <username> | disable <username> | enable <username> | remove <username>>

DESCRIPTION
  Manage CUBE-local accounts; federated identities remain externally managed.
  Use `sudo user …` for lifecycle operations; add prompts for the email and a
  hidden password, with a confirmation.

OPTIONS
  SUBCOMMANDS:
    add      Make a local account: prompts for its email, then a hidden password twice
      <username>  The CUBE-local account
    inspect  Show a local account
      <username>  The CUBE-local account
    disable  Disable a local account
      <username>  The CUBE-local account
    enable   Enable a disabled local account
      <username>  The CUBE-local account
    remove   Remove a local account
      <username>  The CUBE-local account

EXAMPLES
  sudo user add jack.bivowac
  sudo user disable jack.bivowac
  sudo user remove jack.bivowac
```

### `sudo` {#sudo}

```text
USAGE
  sudo <command> [arguments...]

DESCRIPTION
  Run one ChRIS command with a temporary administrator identity. It asks for
  an administrator username and a hidden password on the active surface. The
  elevated CUBE token is used only for the nested command; it is not saved or
  made the session identity.

EXAMPLES
  sudo group adduser pacs_users peter.hong
  sudo plugin add pl-dircopy
```

## Settings {#section-settings}

How the shell behaves: prompt, timing, physical paths, debug output.

| Command | What it does |
| --- | --- |
| [`prompt`](#prompt) | List available prompt themes or switch the active theme |
| [`physicalmode`](#physicalmode) | Toggle or display physical filesystem mode |
| [`timing`](#timing) | Toggle or display command timing mode |
| [`debug`](#debug) | Toggle or display debug mode (verbose logging) |

### `prompt` {#prompt}

```text
USAGE
  prompt [list | <theme>]

DESCRIPTION
  List available prompt themes or switch the active theme: list shows every
  theme and marks the active one; a theme name switches to it at once.

EXAMPLES
  prompt             # Show current theme
  prompt list        # List all themes
  prompt default     # Switch to single-line smart-truncation theme
  prompt p10k        # Switch to two-line Powerlevel10k-inspired theme
```

### `physicalmode` {#physicalmode}

```text
USAGE
  physicalmode [on | off]

DESCRIPTION
  Shows whether paths are used directly, as CUBE stores them, or resolved
  through the logical-to-physical mapping; or turns physical mode on or off.

OPTIONS
  SUBCOMMANDS:
    (none)  Show whether physical mode is on
    on      Enable physical mode (paths used directly)
    off     Disable physical mode (use logical-to-physical mapping)

EXAMPLES
  physicalmode          # Show current status
  physicalmode on       # Enable physical mode
  physicalmode off      # Disable physical mode
```

### `timing` {#timing}

```text
USAGE
  timing [on | off]

DESCRIPTION
  Shows whether the run time of each command is displayed after it, or turns
  that on or off.

OPTIONS
  SUBCOMMANDS:
    (none)  Show whether command timing is on
    on      Show the run time after each command
    off     Hide the run time

EXAMPLES
  timing                # Show current status
  timing on             # Enable timing display
  timing off            # Disable timing display
```

### `debug` {#debug}

```text
USAGE
  debug [on | off]

DESCRIPTION
  Shows whether the session's debug mode, verbose error logging, is on, or
  turns it on or off. A session whose backend has no debug mode says so.

OPTIONS
  SUBCOMMANDS:
    (none)  Show whether debug mode is on
    on      Enable debug logging
    off     Disable debug logging

EXAMPLES
  debug                 # Show current status
  debug on              # Enable debug mode
  debug off             # Disable debug mode
```

## General {#section-general}

Help, finding a command by a word, release notes, versions, and leaving.

| Command | What it does |
| --- | --- |
| [`exit`](#exit) | Exit the shell |
| [`version`](#version) | Report the versions of the mise stack layers running this session |
| [`notes`](#notes) | What the installed releases changed, for the operator |
| [`date`](#date) | Print the current date and time |
| [`help`](#help) | Display help information |
| [`command`](#command) | Run the system program of a name, not the builtin |
| [`apropos`](#apropos) | Find commands by a word in their name, summary or description |
| [`man`](#man) | The page for a command, a section or a Shell topic (help, by its Unix name) |
| [`kill`](#kill) | Ask a running task to stop |
| [`wait`](#wait) | Follow a task until it ends |
| [`fg`](#fg) | Bring a joblet to the front |
| [`joblets`](#joblets) | List the lines run in the background |
| [`set`](#set) | List the variables, or show one |
| [`echo`](#echo) | Write words on a line |
| [`printf`](#printf) | Write arguments under a format |
| [`unset`](#unset) | Remove variables |

### `exit` {#exit}

```text
USAGE
  exit

DESCRIPTION
  Exit the shell

EXAMPLES
  exit
```

### `version` {#version}

```text
USAGE
  version

DESCRIPTION
  Report the versions of the mise stack layers running this session

EXAMPLES
  version
```

### `notes` {#notes}

```text
2027-01-01 · argus 0.63.0 · brasa 0.60.0 · chell 5.21.5 · calypso 0.31.3
  argus    Try PHAROS, redrawn: panes are plain outlines, and their controls fold out from two corners.
  argus    A script that needs settings can be run from its screen: fill them in and press RUN THE SCRIPT.
  argus    People can sign in to a ChRIS on a cluster at an address of your own, with a certificate browsers trust.
  argus    ARGUS is silent until you turn sound on with AUDIO in the header's menu.
  argus    See a graph draw itself again when the browser drops its 3D, instead of a white pane.
  argus    A VM or a script pressed on the dashboard in a narrow window answers in the console, where the press used to do nothing.
  argus    A long question, such as what a cluster build makes and costs, is now shown whole instead of only its last words.
  argus    The script screen no longer shows a script's name and parameters as steps to run, and saving a script keeps them.
  brasa    A script's status says whether a new account's password is saved or will be asked.
  brasa    A build, a deploy or an account line can answer its own question with `--yes`, so a script runs unattended.
  chell    (internal changes only; notes --all shows them)
  calypso  (internal changes only; notes --all shows them)

214 earlier releases: notes --since N, or a date
```

### `date` {#date}

```text
USAGE
  date [-u] [format]

DESCRIPTION
  Prints the current date and time, in the spirit of UNIX date. Use -u for UTC
  and +FORMAT for a strftime-style format string. Reports the time only; it
  never sets the clock.

OPTIONS
  [format]   + and a strftime-style format (e.g. +%Y-%m-%d, +%H:%M:%S)
  -u, --utc  Print (or interpret) time in UTC

EXAMPLES
  date
  date -u
  date +%Y-%m-%d
  date "+%A, %B %e %Y"
```

### `help` {#help}

```text
USAGE
  help [topic…]

DESCRIPTION
  Display help information

OPTIONS
  [topic…]  A command, a section or a Shell topic; help pacs query, a subcommand

EXAMPLES
  help                  # List all commands
  help games            # The /usr/games shelf, by category
  help ls               # Show help for ls
  help timing           # Show help for timing
```

### `apropos` {#apropos}

```text
USAGE
  apropos <word…>

DESCRIPTION
  Search every command, section and Shell topic for a word, in any case.
  Nothing found is exit 1, as apropos is. man -k <word> is the same.

OPTIONS
  <word…>  The word to look for; several words are one phrase

EXAMPLES
  apropos dicom
  apropos link
  man -k pull
```

### `man` {#man}

```text
USAGE
  man [-k] [topic…]

DESCRIPTION
  man <name> is help <name>; man -k <word> is apropos <word>

OPTIONS
  [topic…]  A command, a section or a Shell topic; with -k, the word to look for
  -k        Look for the word, as apropos does

EXAMPLES
  man grep
  man PACS
  man -k dicom
```

### `kill` {#kill}

```text
USAGE
  kill <task…>

DESCRIPTION
  Asks each task to stop: /proc/<source>/<id>, <source>/<id>, a joblet's %N,
  or its name alone when one source has it. Quiet when it is asked, as kill
  is. The task ends when its current operation does: a cloud job cut short can
  leave its state locked, so a task is never forced, there is no -9, and a
  second kill says so instead.

OPTIONS
  <task…>  Each task: /proc/<source>/<id>, <source>/<id>, %N, or its name

EXAMPLES
  kill /proc/steps/trial-build
  kill trial-build
  kill %1
```

### `wait` {#wait}

```text
USAGE
  wait [task…]

DESCRIPTION
  Follows each task's log until it ends, then says how it ended; bare, every
  running task. The status is the tasks': 0 when all ended done. Ctrl-C stops
  following and leaves the task running; wait again picks it up.

OPTIONS
  [task…]  Each task, as kill names it; bare, every running task

EXAMPLES
  wait trial-build
  wait %1
  wait
```

### `fg` {#fg}

```text
USAGE
  fg [job]

DESCRIPTION
  Asks the question the joblet waits on here, then follows its log until it
  ends; bare, the most recent joblet. Any surface of the session may bring any
  joblet forward. The status is the joblet's: 0 when it ended done. Ctrl-C
  stops following and leaves it running; kill %N stops it.

OPTIONS
  [job]  The joblet: %N; bare, the most recent

EXAMPLES
  fg
  fg %2
```

### `joblets` {#joblets}

```text
USAGE
  joblets

DESCRIPTION
  Lists every joblet the session keeps, by number: a line ended with & runs as
  one, at /proc/joblets/<N>, its output in /proc/joblets/<N>/log. Each reads
  Running, Waiting for an answer, Done, Failed (with its exit status),
  Stopped, or Ended by restart. A joblet stands where its line was typed and
  starts with its variables; its own cd and assignments stay inside it. fg %N
  follows one, kill %N stops one.

EXAMPLES
  pull pacs PatientID:1234 &
  joblets
  fg %1
  kill %1
  cat /proc/joblets/1/log
```

### `set` {#set}

```text
USAGE
  set [name]

DESCRIPTION
  Bare, lists every variable in scope: its name, the kind of answer it holds,
  and what it expands to; a manifest's parameters are marked read-only. With a
  name, shows that variable's answer whole (JSON for a model) and answers with
  it, so it can be captured again. A variable is set by a line of its own:
  NAME=$(command) holds what the command answered (its model, or the text it
  printed when it has none), NAME=word holds one word. ${NAME} expands to its
  rows; ${NAME.field} to a field of its model. See help variables.

OPTIONS
  [name]  The variable to show whole; bare, every variable is listed

EXAMPLES
  set
  set A
  A=$(ls ~/uploads)
  LABEL='sag cohort'
```

### `echo` {#echo}

```text
USAGE
  echo [WORD]…

DESCRIPTION
  Writes its words joined by a space and ends the line. It takes no option and
  reads no escape, since the System V and BSD echos disagree on both; -n, -e
  or -E as the first word is refused by name rather than obeyed; later it is a
  word. A field of a variable is a word like any other: echo ${R.feedId}. It
  answers with text, so A=$(echo …) holds what it wrote. To see a variable
  whole, set NAME.

EXAMPLES
  echo hello
  echo feed ${R.feedId}
  X=$(echo t1 cohort)
```

### `printf` {#printf}

```text
USAGE
  printf <format> [argument…]

DESCRIPTION
  Writes each argument under the format, as POSIX printf does: %s a word, %d
  and %i a whole number, %% a percent sign, each with the flags - 0 + and
  space, a width and a precision (%-12s, %05d, %.3s). With more arguments than
  the format takes, the format is written again until they run out; one
  missing is empty for %s and 0 for %d. The escapes are \n, \t and \\; a
  backslash in quotes reaches printf as written, so '%s\n' or "%s\n" writes a
  newline. Any other conversion or escape is refused by name. A session writes
  whole lines, so the text always ends its line. It answers with text, so
  A=$(printf …) holds what it wrote. An argument that starts with a dash (-5)
  follows --: printf -- '%d' -5.

OPTIONS
  <format>     The format: %s, %d, %i and %% with flags, width and precision; the escapes \n, \t and \\
  [argument…]  The values the format takes, in turn

EXAMPLES
  printf "feed %s: %s" ${R.feedId} done
  printf '%-8s %5d\n' a 1 bb 22
  NAME=$(printf "%s-%03d" scan 7)
```

### `unset` {#unset}

```text
USAGE
  unset <name…>

DESCRIPTION
  Removes each named variable from the scope the line runs in. Quiet when it
  removes, as unset is. A manifest's parameter and the session's own names
  (cwd, listing, gather) are read-only and refuse by name.

OPTIONS
  <name…>  The variables to remove

EXAMPLES
  unset A
  unset A B
```
