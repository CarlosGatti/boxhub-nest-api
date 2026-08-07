import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedInstagramMediaScalarWhereInput } from './defined-instagram-media-scalar-where.input';
import { Type } from 'class-transformer';
import { DefinedInstagramMediaUpdateManyMutationInput } from './defined-instagram-media-update-many-mutation.input';

@InputType()
export class DefinedInstagramMediaUpdateManyWithWhereWithoutIntegrationInput {

    @Field(() => DefinedInstagramMediaScalarWhereInput, {nullable:false})
    @Type(() => DefinedInstagramMediaScalarWhereInput)
    where!: DefinedInstagramMediaScalarWhereInput;

    @Field(() => DefinedInstagramMediaUpdateManyMutationInput, {nullable:false})
    @Type(() => DefinedInstagramMediaUpdateManyMutationInput)
    data!: DefinedInstagramMediaUpdateManyMutationInput;
}
