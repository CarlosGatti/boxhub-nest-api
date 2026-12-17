import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleReplacementCreateManyOriginalAssignmentInput } from './csp-schedule-replacement-create-many-original-assignment.input';
import { Type } from 'class-transformer';

@InputType()
export class CspScheduleReplacementCreateManyOriginalAssignmentInputEnvelope {

    @Field(() => [CspScheduleReplacementCreateManyOriginalAssignmentInput], {nullable:false})
    @Type(() => CspScheduleReplacementCreateManyOriginalAssignmentInput)
    data!: Array<CspScheduleReplacementCreateManyOriginalAssignmentInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
