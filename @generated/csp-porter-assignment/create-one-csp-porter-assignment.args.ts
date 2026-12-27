import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspPorterAssignmentCreateInput } from './csp-porter-assignment-create.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateOneCspPorterAssignmentArgs {

    @Field(() => CspPorterAssignmentCreateInput, {nullable:false})
    @Type(() => CspPorterAssignmentCreateInput)
    data!: CspPorterAssignmentCreateInput;
}
