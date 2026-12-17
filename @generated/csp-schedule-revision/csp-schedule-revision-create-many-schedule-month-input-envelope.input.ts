import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleRevisionCreateManyScheduleMonthInput } from './csp-schedule-revision-create-many-schedule-month.input';
import { Type } from 'class-transformer';

@InputType()
export class CspScheduleRevisionCreateManyScheduleMonthInputEnvelope {

    @Field(() => [CspScheduleRevisionCreateManyScheduleMonthInput], {nullable:false})
    @Type(() => CspScheduleRevisionCreateManyScheduleMonthInput)
    data!: Array<CspScheduleRevisionCreateManyScheduleMonthInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
