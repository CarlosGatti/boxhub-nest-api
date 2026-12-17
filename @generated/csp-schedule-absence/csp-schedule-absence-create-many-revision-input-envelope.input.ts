import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleAbsenceCreateManyRevisionInput } from './csp-schedule-absence-create-many-revision.input';
import { Type } from 'class-transformer';

@InputType()
export class CspScheduleAbsenceCreateManyRevisionInputEnvelope {

    @Field(() => [CspScheduleAbsenceCreateManyRevisionInput], {nullable:false})
    @Type(() => CspScheduleAbsenceCreateManyRevisionInput)
    data!: Array<CspScheduleAbsenceCreateManyRevisionInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
