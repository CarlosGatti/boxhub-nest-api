import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleAssignmentCreateManyRevisionInput } from './csp-schedule-assignment-create-many-revision.input';
import { Type } from 'class-transformer';

@InputType()
export class CspScheduleAssignmentCreateManyRevisionInputEnvelope {

    @Field(() => [CspScheduleAssignmentCreateManyRevisionInput], {nullable:false})
    @Type(() => CspScheduleAssignmentCreateManyRevisionInput)
    data!: Array<CspScheduleAssignmentCreateManyRevisionInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
