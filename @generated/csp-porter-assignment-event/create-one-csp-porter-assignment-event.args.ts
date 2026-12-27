import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspPorterAssignmentEventCreateInput } from './csp-porter-assignment-event-create.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateOneCspPorterAssignmentEventArgs {

    @Field(() => CspPorterAssignmentEventCreateInput, {nullable:false})
    @Type(() => CspPorterAssignmentEventCreateInput)
    data!: CspPorterAssignmentEventCreateInput;
}
