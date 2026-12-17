import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleUnitCreateInput } from './csp-schedule-unit-create.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateOneCspScheduleUnitArgs {

    @Field(() => CspScheduleUnitCreateInput, {nullable:false})
    @Type(() => CspScheduleUnitCreateInput)
    data!: CspScheduleUnitCreateInput;
}
