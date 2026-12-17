import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleUnitWhereUniqueInput } from './csp-schedule-unit-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleUnitCreateWithoutPostsInput } from './csp-schedule-unit-create-without-posts.input';

@InputType()
export class CspScheduleUnitCreateOrConnectWithoutPostsInput {

    @Field(() => CspScheduleUnitWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleUnitWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleUnitWhereUniqueInput, 'id' | 'code'>;

    @Field(() => CspScheduleUnitCreateWithoutPostsInput, {nullable:false})
    @Type(() => CspScheduleUnitCreateWithoutPostsInput)
    create!: CspScheduleUnitCreateWithoutPostsInput;
}
