import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedInstagramMediaWhereInput } from './defined-instagram-media-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyDefinedInstagramMediaArgs {

    @Field(() => DefinedInstagramMediaWhereInput, {nullable:true})
    @Type(() => DefinedInstagramMediaWhereInput)
    where?: DefinedInstagramMediaWhereInput;
}
