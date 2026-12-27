import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspPorterWorkCalendarWhereInput } from './csp-porter-work-calendar-where.input';
import { Type } from 'class-transformer';
import { CspPorterWorkCalendarOrderByWithRelationInput } from './csp-porter-work-calendar-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { CspPorterWorkCalendarWhereUniqueInput } from './csp-porter-work-calendar-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CspPorterWorkCalendarScalarFieldEnum } from './csp-porter-work-calendar-scalar-field.enum';

@ArgsType()
export class FindFirstCspPorterWorkCalendarOrThrowArgs {

    @Field(() => CspPorterWorkCalendarWhereInput, {nullable:true})
    @Type(() => CspPorterWorkCalendarWhereInput)
    where?: CspPorterWorkCalendarWhereInput;

    @Field(() => [CspPorterWorkCalendarOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CspPorterWorkCalendarOrderByWithRelationInput>;

    @Field(() => CspPorterWorkCalendarWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<CspPorterWorkCalendarWhereUniqueInput, 'id'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [CspPorterWorkCalendarScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof CspPorterWorkCalendarScalarFieldEnum>;
}
