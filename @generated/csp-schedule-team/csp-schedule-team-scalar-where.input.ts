import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFilter } from '../prisma/string-filter.input';
import { IntFilter } from '../prisma/int-filter.input';

@InputType()
export class CspScheduleTeamScalarWhereInput {

    @Field(() => [CspScheduleTeamScalarWhereInput], {nullable:true})
    AND?: Array<CspScheduleTeamScalarWhereInput>;

    @Field(() => [CspScheduleTeamScalarWhereInput], {nullable:true})
    OR?: Array<CspScheduleTeamScalarWhereInput>;

    @Field(() => [CspScheduleTeamScalarWhereInput], {nullable:true})
    NOT?: Array<CspScheduleTeamScalarWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    id?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    unitId?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    code?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    label?: StringFilter;

    @Field(() => IntFilter, {nullable:true})
    sortOrder?: IntFilter;
}
