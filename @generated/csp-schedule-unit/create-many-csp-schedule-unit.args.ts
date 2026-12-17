import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleUnitCreateManyInput } from './csp-schedule-unit-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyCspScheduleUnitArgs {

    @Field(() => [CspScheduleUnitCreateManyInput], {nullable:false})
    @Type(() => CspScheduleUnitCreateManyInput)
    data!: Array<CspScheduleUnitCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
