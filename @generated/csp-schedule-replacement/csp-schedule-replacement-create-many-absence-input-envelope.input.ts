import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleReplacementCreateManyAbsenceInput } from './csp-schedule-replacement-create-many-absence.input';
import { Type } from 'class-transformer';

@InputType()
export class CspScheduleReplacementCreateManyAbsenceInputEnvelope {

    @Field(() => [CspScheduleReplacementCreateManyAbsenceInput], {nullable:false})
    @Type(() => CspScheduleReplacementCreateManyAbsenceInput)
    data!: Array<CspScheduleReplacementCreateManyAbsenceInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
