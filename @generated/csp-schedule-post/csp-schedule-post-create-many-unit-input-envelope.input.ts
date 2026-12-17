import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspSchedulePostCreateManyUnitInput } from './csp-schedule-post-create-many-unit.input';
import { Type } from 'class-transformer';

@InputType()
export class CspSchedulePostCreateManyUnitInputEnvelope {

    @Field(() => [CspSchedulePostCreateManyUnitInput], {nullable:false})
    @Type(() => CspSchedulePostCreateManyUnitInput)
    data!: Array<CspSchedulePostCreateManyUnitInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
