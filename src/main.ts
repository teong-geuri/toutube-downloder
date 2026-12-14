#!/usr/bin/env node
import { runCli, fatal } from "./app";
void runCli(process.argv.slice(2)).catch(fatal);
