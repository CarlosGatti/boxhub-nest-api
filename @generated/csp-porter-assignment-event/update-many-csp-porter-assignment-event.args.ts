import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspPorterAssignmentEventUpdateManyMutationInput } from './csp-porter-assignment-event-update-many-mutation.input';
import { Type } from 'class-transformer';
import { CspPorterAssignmentEventWhereInput } from './csp-porter-assignment-event-where.input';

@ArgsType()
export class UpdateManyCspPorterAssignmentEventArgs {

    @Field(() => CspPorterAssignmentEventUpdateManyMutationInput, {nullable:false})
    @Type(() => CspPorterAssignmentEventUpdateManyMutationInput)
    data!: CspPorterAssignmentEventUpdateManyMutationInput;

    @Field(() => CspPorterAssignmentEventWhereInput, {nullable:true})
    @Type(() => CspPorterAssignmentEventWhereInput)
    where?: CspPorterAssignmentEventWhereInput;
}
