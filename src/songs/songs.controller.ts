import {
    Body,
    Controller,
    DefaultValuePipe,
    Delete,
    Get,
    Param,
    ParseIntPipe,
    Post,
    Put,
    Query,
    Scope,
} from '@nestjs/common';

import { UpdateResult } from 'typeorm';
import { SongsService } from './songs.service';
import { CreateSongDto } from './dto/create-song.dto/create-song.dto';
import { Song } from './song.entity';
import { UpdateSongDto } from './dto/update-song.dto';
import { Pagination } from 'nestjs-typeorm-paginate/dist/pagination';

@Controller({
    path: 'songs',
    scope: Scope.REQUEST,
})
export class SongsController {
    constructor(private songsService: SongsService) {

    }
    @Post()
    create(@Body() createSongDto: CreateSongDto): Promise<Song> {
        return this.songsService.create(createSongDto);
    }

    @Get()
    findAll(
        @Query('page', new DefaultValuePipe(1), ParseIntPipe)
        page: number = 1,
        @Query('limit', new DefaultValuePipe(10), ParseIntPipe)
        limit: number = 10,
    ): Promise<Pagination<Song>> {
        limit = limit > 100 ? 100 : limit;
        return this.songsService.paginate({
            page,
            limit,
        });
    }


    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number): Promise<Song | null> {
        return this.songsService.findOne(id);
    }

    @Delete(':id')
    delete(@Param('id', ParseIntPipe) id: number): Promise<void> {
        return this.songsService.remove(id);

    }

    @Put(':id')
    update(@Param('id', ParseIntPipe) id: number,
        @Body() updateSongDTO: UpdateSongDto,
    ): Promise<UpdateResult> {
        return this.songsService.update(id, updateSongDTO);
    }




}

