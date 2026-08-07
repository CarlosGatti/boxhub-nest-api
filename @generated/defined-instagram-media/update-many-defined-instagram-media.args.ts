import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedInstagramMediaUpdateManyMutationInput } from './defined-instagram-media-update-many-mutation.input';
import { Type } from 'class-transformer';
import { DefinedInstagramMediaWhereInput } from './defined-instagram-media-where.input';

@ArgsType()
export class UpdateManyDefinedInstagramMediaArgs {

    @Field(() => DefinedInstagramMediaUpdateManyMutationInput, {nullable:false})
    @Type(() => DefinedInstagramMediaUpdateManyMutationInput)
    data!: DefinedInstagramMediaUpdateManyMutationInput;

    @Field(() => DefinedInstagramMediaWhereInput, {nullable:true})
    @Type(() => DefinedInstagramMediaWhereInput)
    where?: DefinedInstagramMediaWhereInput;
}
