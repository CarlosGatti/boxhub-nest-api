import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedInstagramMediaCreateManyInput } from './defined-instagram-media-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyDefinedInstagramMediaArgs {

    @Field(() => [DefinedInstagramMediaCreateManyInput], {nullable:false})
    @Type(() => DefinedInstagramMediaCreateManyInput)
    data!: Array<DefinedInstagramMediaCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
