import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { ID } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CspInmate } from '../csp-inmate/csp-inmate.model';
import { CspHousingCell } from '../csp-housing-cell/csp-housing-cell.model';
import { User } from '../user/user.model';

@ObjectType()
export class CspHousingAssignment {

    @Field(() => ID, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    inmateId!: string;

    @Field(() => String, {nullable:false})
    cellId!: string;

    @Field(() => Date, {nullable:false})
    startedAt!: Date;

    @Field(() => Date, {nullable:true})
    endedAt!: Date | null;

    @Field(() => Date, {nullable:true})
    verifiedAt!: Date | null;

    @Field(() => Int, {nullable:true})
    verifiedByUserId!: number | null;

    @Field(() => String, {nullable:true})
    note!: string | null;

    @Field(() => CspInmate, {nullable:false})
    inmate?: CspInmate;

    @Field(() => CspHousingCell, {nullable:false})
    cell?: CspHousingCell;

    @Field(() => User, {nullable:true})
    verifiedBy?: User | null;
}
