import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleReplacementCreateManyRevisionInput } from './csp-schedule-replacement-create-many-revision.input';
import { Type } from 'class-transformer';

@InputType()
export class CspScheduleReplacementCreateManyRevisionInputEnvelope {

    @Field(() => [CspScheduleReplacementCreateManyRevisionInput], {nullable:false})
    @Type(() => CspScheduleReplacementCreateManyRevisionInput)
    data!: Array<CspScheduleReplacementCreateManyRevisionInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
