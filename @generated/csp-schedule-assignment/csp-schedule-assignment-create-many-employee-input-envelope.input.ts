import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleAssignmentCreateManyEmployeeInput } from './csp-schedule-assignment-create-many-employee.input';
import { Type } from 'class-transformer';

@InputType()
export class CspScheduleAssignmentCreateManyEmployeeInputEnvelope {

    @Field(() => [CspScheduleAssignmentCreateManyEmployeeInput], {nullable:false})
    @Type(() => CspScheduleAssignmentCreateManyEmployeeInput)
    data!: Array<CspScheduleAssignmentCreateManyEmployeeInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
