import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleAssignmentUpdateManyMutationInput } from './csp-schedule-assignment-update-many-mutation.input';
import { Type } from 'class-transformer';
import { CspScheduleAssignmentWhereInput } from './csp-schedule-assignment-where.input';

@ArgsType()
export class UpdateManyCspScheduleAssignmentArgs {

    @Field(() => CspScheduleAssignmentUpdateManyMutationInput, {nullable:false})
    @Type(() => CspScheduleAssignmentUpdateManyMutationInput)
    data!: CspScheduleAssignmentUpdateManyMutationInput;

    @Field(() => CspScheduleAssignmentWhereInput, {nullable:true})
    @Type(() => CspScheduleAssignmentWhereInput)
    where?: CspScheduleAssignmentWhereInput;
}
