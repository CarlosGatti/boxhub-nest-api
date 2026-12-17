import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleUnitMemberCreateManyUnitInput } from './csp-schedule-unit-member-create-many-unit.input';
import { Type } from 'class-transformer';

@InputType()
export class CspScheduleUnitMemberCreateManyUnitInputEnvelope {

    @Field(() => [CspScheduleUnitMemberCreateManyUnitInput], {nullable:false})
    @Type(() => CspScheduleUnitMemberCreateManyUnitInput)
    data!: Array<CspScheduleUnitMemberCreateManyUnitInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
