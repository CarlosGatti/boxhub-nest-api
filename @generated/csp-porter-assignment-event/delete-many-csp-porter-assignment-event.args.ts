import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspPorterAssignmentEventWhereInput } from './csp-porter-assignment-event-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyCspPorterAssignmentEventArgs {

    @Field(() => CspPorterAssignmentEventWhereInput, {nullable:true})
    @Type(() => CspPorterAssignmentEventWhereInput)
    where?: CspPorterAssignmentEventWhereInput;
}
