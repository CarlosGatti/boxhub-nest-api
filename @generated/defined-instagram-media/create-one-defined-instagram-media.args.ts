import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedInstagramMediaCreateInput } from './defined-instagram-media-create.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateOneDefinedInstagramMediaArgs {

    @Field(() => DefinedInstagramMediaCreateInput, {nullable:false})
    @Type(() => DefinedInstagramMediaCreateInput)
    data!: DefinedInstagramMediaCreateInput;
}
