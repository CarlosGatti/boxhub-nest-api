import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleReplacementCreateManyCoverEmployeeInput } from './csp-schedule-replacement-create-many-cover-employee.input';
import { Type } from 'class-transformer';

@InputType()
export class CspScheduleReplacementCreateManyCoverEmployeeInputEnvelope {

    @Field(() => [CspScheduleReplacementCreateManyCoverEmployeeInput], {nullable:false})
    @Type(() => CspScheduleReplacementCreateManyCoverEmployeeInput)
    data!: Array<CspScheduleReplacementCreateManyCoverEmployeeInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
