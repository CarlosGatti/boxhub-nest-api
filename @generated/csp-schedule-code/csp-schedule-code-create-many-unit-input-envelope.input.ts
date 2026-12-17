import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleCodeCreateManyUnitInput } from './csp-schedule-code-create-many-unit.input';
import { Type } from 'class-transformer';

@InputType()
export class CspScheduleCodeCreateManyUnitInputEnvelope {

    @Field(() => [CspScheduleCodeCreateManyUnitInput], {nullable:false})
    @Type(() => CspScheduleCodeCreateManyUnitInput)
    data!: Array<CspScheduleCodeCreateManyUnitInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
