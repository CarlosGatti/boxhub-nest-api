import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspPorterWorkCalendarWhereUniqueInput } from './csp-porter-work-calendar-where-unique.input';
import { Type } from 'class-transformer';
import { CspPorterWorkCalendarCreateInput } from './csp-porter-work-calendar-create.input';
import { CspPorterWorkCalendarUpdateInput } from './csp-porter-work-calendar-update.input';

@ArgsType()
export class UpsertOneCspPorterWorkCalendarArgs {

    @Field(() => CspPorterWorkCalendarWhereUniqueInput, {nullable:false})
    @Type(() => CspPorterWorkCalendarWhereUniqueInput)
    where!: Prisma.AtLeast<CspPorterWorkCalendarWhereUniqueInput, 'id'>;

    @Field(() => CspPorterWorkCalendarCreateInput, {nullable:false})
    @Type(() => CspPorterWorkCalendarCreateInput)
    create!: CspPorterWorkCalendarCreateInput;

    @Field(() => CspPorterWorkCalendarUpdateInput, {nullable:false})
    @Type(() => CspPorterWorkCalendarUpdateInput)
    update!: CspPorterWorkCalendarUpdateInput;
}
