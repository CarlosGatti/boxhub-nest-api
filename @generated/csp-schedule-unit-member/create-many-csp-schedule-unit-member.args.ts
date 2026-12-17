import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleUnitMemberCreateManyInput } from './csp-schedule-unit-member-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyCspScheduleUnitMemberArgs {

    @Field(() => [CspScheduleUnitMemberCreateManyInput], {nullable:false})
    @Type(() => CspScheduleUnitMemberCreateManyInput)
    data!: Array<CspScheduleUnitMemberCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
