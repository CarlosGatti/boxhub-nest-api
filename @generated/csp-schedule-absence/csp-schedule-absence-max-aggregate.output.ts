import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CspAbsenceType } from '../prisma/csp-absence-type.enum';

@ObjectType()
export class CspScheduleAbsenceMaxAggregate {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:true})
    revisionId?: string;

    @Field(() => String, {nullable:true})
    assignmentId?: string;

    @Field(() => CspAbsenceType, {nullable:true})
    absenceType?: keyof typeof CspAbsenceType;

    @Field(() => String, {nullable:true})
    note?: string;
}
