import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleRotationCreateManyUnitInput } from './csp-schedule-rotation-create-many-unit.input';
import { Type } from 'class-transformer';

@InputType()
export class CspScheduleRotationCreateManyUnitInputEnvelope {

    @Field(() => [CspScheduleRotationCreateManyUnitInput], {nullable:false})
    @Type(() => CspScheduleRotationCreateManyUnitInput)
    data!: Array<CspScheduleRotationCreateManyUnitInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
